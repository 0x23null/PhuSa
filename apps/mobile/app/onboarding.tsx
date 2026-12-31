import Animated, { cancelAnimation, Easing, runOnJS, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { ComponentRef, useEffect, useRef, useState } from 'react';
import { ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Defs, RadialGradient, Rect, Stop } from 'react-native-svg';
import { OnboardingArtwork, IntroSlide } from '@/components/OnboardingArtwork';
import { onboardingLayout } from '@/components/onboardingLayout';
import { Icon } from '@/components/Icon';
import { PressableScale } from '@/components/MotionPrimitives';
import { PhusaLogo } from '@/components/PhusaLogo';
import { FirstFrame } from '@/components/skia/AppSplashOverlay';
import { useAppState } from '@/state/AppStateContext';
import { fonts } from '@/theme/tokens';

const SLIDES: { key: IntroSlide; titleLead: string; titleEm: string; description: string }[] = [
  { key:'qr', titleLead:'Thẻ hội viên\ntrên ', titleEm:'điện thoại', description:'Đến phòng tập, nhấn “Hiện\u00a0mã\u00a0QR” để lễ tân quét.' },
  { key:'book', titleLead:'Đặt lịch tập\nchỉ với ', titleEm:'vài chạm', description:'Chọn giờ phù hợp, giữ chỗ lớp Yoga hoặc đặt lịch tập riêng với PT.' },
  { key:'ai', titleLead:'Chọn giờ tập\ncùng ', titleEm:'trợ lý', description:'Hỏi nhanh mật độ phòng, hạn thẻ và gợi ý buổi tập hôm nay.' }
];
const clamp=(min:number,x:number,max:number)=>Math.max(min,Math.min(x,max));
const ease=Easing.bezier(.19,.85,.23,1);

function StepDot({ selected }: { selected:boolean }) {
  const reduced=useReducedMotion();
  const style=useAnimatedStyle(()=>{
    const width=selected?26:8, backgroundColor=selected?'#bd5d32':'#dac9ba';
    return reduced?{width,backgroundColor}:{width:withTiming(width,{duration:350,easing:Easing.bezier(.22,1,.36,1)}),backgroundColor:withTiming(backgroundColor,{duration:200})};
  });
  return <Animated.View style={[styles.dot,style]}/>;
}
function IntroCopy({children,direction,order}:{children:React.ReactNode;direction:number;order:number}) {
  const reduced=useReducedMotion(),p=useSharedValue(reduced?1:0);
  const { splashVisible } = useAppState();
  useEffect(()=>{if(splashVisible)return;p.value=reduced?1:withDelay(65+order*50,withTiming(1,{duration:360,easing:ease}));return ()=>cancelAnimation(p)},[p,reduced,order,splashVisible]);
  const motion=useAnimatedStyle(()=>({opacity:p.value,transform:[{translateX:direction*22*(1-p.value)},{translateY:12*(1-p.value)}]}));
  return <Animated.View style={motion}>{children}</Animated.View>;
}
export default function OnboardingScreen() {
  const reportFrame = React.useContext(FirstFrame);
  const router=useRouter(), {width,height}=useWindowDimensions(), insets=useSafeAreaInsets();
  const {available,compact,titleSize,descriptionSize,descGap,artSize,CTAHeight,footerGap}=onboardingLayout(width,height,insets.top,insets.bottom);
  const reduced=useReducedMotion();
  const [page,setPage]=useState({index:0,direction:0});
  const [leaving,setLeaving]=useState(false);
  const indexRef=useRef(0), finishing=useRef(false), nextBtnRef=useRef<ComponentRef<typeof View>>(null);
  const measuredAnchor=useRef<{x:number;y:number;width:number;height:number;viewportWidth:number;viewportHeight:number;insetTop:number;insetBottom:number}|null>(null);
  const anchorGeneration=useRef(0);
  const alive=useRef(true), measureFallback=useRef<ReturnType<typeof setTimeout>|null>(null);
  useEffect(()=>{
    alive.current=true;
    return ()=>{
      alive.current=false;
      if(measureFallback.current)clearTimeout(measureFallback.current);
    };
  },[]);
  const {setHasOnboarded,triggerFluidReveal,splashVisible}=useAppState();
  // Warm the real login route only after the launch overlay is gone. Expo
  // Router reuses its preloaded stack entry on replace, including native views.
  const warmed = useRef(false);
  useEffect(() => {
    if (reduced || splashVisible || leaving || warmed.current) return;
    const idle = requestIdleCallback(() => {
      if (!alive.current || finishing.current || warmed.current) return;
      warmed.current = true;
      router.prefetch('/auth');
    });
    return () => cancelIdleCallback(idle);
  }, [router, reduced, splashVisible, leaving]);
  const drag=useSharedValue(0);
  const select=(next:number)=>{
    if(finishing.current||next<0||next>=SLIDES.length||next===indexRef.current) return;
    const direction=Math.sign(next-indexRef.current);
    indexRef.current=next; drag.value=0;setPage({index:next,direction});
  };
  const gesture=Gesture.Pan().activeOffsetX([-12,12]).failOffsetY([-20,20])
    .onUpdate(e=>{if(!reduced){const permitted=page.index-Math.sign(e.translationX)>=0&&page.index-Math.sign(e.translationX)<SLIDES.length;drag.value=Math.max(-80,Math.min(80,e.translationX*(permitted ? .35 : .1)));}})
    .onEnd(e=>{if(Math.abs(e.translationX)>Math.max(40,Math.abs(e.translationY)))runOnJS(select)(page.index-Math.sign(e.translationX));})
    .onFinalize(()=>{drag.value=reduced?0:withTiming(0,{duration:240,easing:ease})});
  // Let a real vertical scroll win once the horizontal gesture fails its Y threshold.
  const verticalScroll=Gesture.Native().requireExternalGestureToFail(gesture);
  const dragStyle=useAnimatedStyle(()=>({transform:[{translateX:drag.value}]}));
  const cacheAnchor=()=>{
    const generation=++anchorGeneration.current;
    measuredAnchor.current=null;
    nextBtnRef.current?.measureInWindow((x,y,w,h)=>{
      if(!alive.current||generation!==anchorGeneration.current||w<=0||h<=0)return;
      measuredAnchor.current={x,y,width:w,height:h,viewportWidth:width,viewportHeight:height,insetTop:insets.top,insetBottom:insets.bottom};
    });
  };
  const finish=(withFluid:boolean)=>{
    if(finishing.current)return;
    finishing.current=true;
    setLeaving(true);
    // Persist onboarding completion only when navigation happens. Avoid
    // serializing the demo snapshot while the first ribbon is trying to rise.
    const goAuth=(fluid:boolean)=>{
      if(!alive.current)return;
      setHasOnboarded(true);
      if(fluid)router.replace({pathname:'/auth',params:{fluid:'1'}});
      else router.replace('/auth');
    };
    if(!withFluid||reduced||!nextBtnRef.current){goAuth(false);return;}
    const begin=(x:number,y:number,w:number,h:number)=>{
      triggerFluidReveal({x,y,width:w,height:h,onComplete:()=>goAuth(true)});
    };
    const anchor=measuredAnchor.current;
    if(anchor&&anchor.viewportWidth===width&&anchor.viewportHeight===height&&anchor.insetTop===insets.top&&anchor.insetBottom===insets.bottom){
      // Footer stays fixed while the page content scrolls. No bridge round
      // trip on press: use the last actual native CTA measurement.
      begin(anchor.x,anchor.y,anchor.width,anchor.height);
      return;
    }
    let resolved=false;
    measureFallback.current=setTimeout(()=>{
      if(resolved||!alive.current)return;
      resolved=true;measureFallback.current=null;goAuth(false);
    },180);
    nextBtnRef.current.measureInWindow((x,y,w,h)=>{
      if(resolved||!alive.current)return;
      resolved=true;
      if(measureFallback.current)clearTimeout(measureFallback.current);
      measureFallback.current=null;
      if(w<=0||h<=0){goAuth(false);return;}
      begin(x,y,w,h);
    });
  };
  const slide=SLIDES[page.index];
  return <SafeAreaView style={styles.safe}>
    <Svg width="100%" height="100%" style={StyleSheet.absoluteFill} pointerEvents="none">
      <Defs><RadialGradient id="glow" cx="50%" cy="36%" rx="86%" ry="44%"><Stop offset="0" stopColor="#f4d1b1"/><Stop offset=".92" stopColor="#f4d1b1" stopOpacity={0}/></RadialGradient></Defs>
      <Rect width="100%" height="100%" fill="url(#glow)"/>
    </Svg>
    <View style={[styles.header,{paddingHorizontal:width*.065,paddingTop:clamp(4,available*.017,16)}]}>
      <PhusaLogo width={117} color="#35251d"/>
      <PressableScale accessibilityRole="button" onPress={()=>finish(false)} style={styles.skip}><Text style={styles.skipText}>Bỏ qua</Text></PressableScale>
    </View>
    <View style={styles.stage} onLayout={() => reportFrame('/onboarding')}>
      <GestureDetector key={slide.key} gesture={verticalScroll}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent} bounces={false} directionalLockEnabled>
        <GestureDetector gesture={gesture}>
          <Animated.View style={[styles.slide,{paddingVertical:available*.01,gap:compact?10:0},dragStyle]}>
          <OnboardingArtwork slide={slide.key} size={artSize} direction={page.direction} paused={leaving}/>
          <View style={{alignItems:'center',paddingHorizontal:width*.06}}>
            <IntroCopy direction={page.direction} order={0}><Text accessibilityRole="header" accessibilityLiveRegion="polite" style={[styles.title,{fontSize:titleSize,letterSpacing:-titleSize*.045}]}>{slide.titleLead}<Text style={{color:'#b45228'}}>{slide.titleEm}</Text></Text></IntroCopy>
            <IntroCopy direction={page.direction} order={1}><Text textBreakStrategy="balanced" style={[styles.description,{fontSize:descriptionSize,lineHeight:descriptionSize*1.55,marginTop:descGap,maxWidth:descriptionSize*17}]}>{slide.description}</Text></IntroCopy>
          </View>
          </Animated.View>
        </GestureDetector>
        </ScrollView>
      </GestureDetector>
    </View>
    <View style={[styles.footer,{paddingHorizontal:width*.065,paddingBottom:clamp(14,available*.04,34),gap:footerGap}]}>
      <View style={{flexDirection:'row'}}>{SLIDES.map((s,i)=><PressableScale key={s.key} accessibilityRole="button" accessibilityLabel={'Trang '+(i+1)} accessibilityState={{selected:i===page.index}} style={styles.dotButton} onPress={()=>select(i)}><StepDot selected={i===page.index}/></PressableScale>)}</View>
      <View ref={nextBtnRef} collapsable={false} onLayout={cacheAnchor} style={{width:'100%'}}>
        <PressableScale accessibilityRole="button" scaleTo={.98} onPress={()=>page.index===SLIDES.length-1?finish(true):select(page.index+1)} style={[styles.next,{minHeight:CTAHeight}]}>
          <LinearGradient colors={['#503425','#301d15']} start={{x:0,y:0}} end={{x:1,y:.7}} style={[StyleSheet.absoluteFill,{borderRadius:40}]} />
          <Text style={styles.nextText}>{page.index===SLIDES.length-1?'Bắt đầu':'Tiếp tục'}</Text><Icon name="arrow_forward" size={22} color="#fffaf0"/>
        </PressableScale>
      </View>
    </View>
  </SafeAreaView>;
}
const styles=StyleSheet.create({
  safe:{flex:1,backgroundColor:'#fffbf4'},
  header:{flexDirection:'row',alignItems:'center',justifyContent:'space-between'},
  skip:{minHeight:44,paddingHorizontal:10,marginRight:-10,borderRadius:24,justifyContent:'center'},
  skipText:{fontFamily:fonts.bodyMedium,fontSize:14,color:'#6d5546'},
  stage:{flex:1,overflow:'hidden'},
  scrollContent:{flexGrow:1},
  slide:{flexGrow:1,alignItems:'center',justifyContent:'space-evenly'},
  // Android CustomLineHeightSpan replaces the first/last font bounds when
  // lineHeight is forced. Plus Jakarta's Vietnamese marks and descenders can
  // exceed those bounds; let native font metrics reserve their full height.
  title:{textAlign:'center',fontFamily:fonts.displayExtra,color:'#35251d',includeFontPadding:true},
  description:{fontFamily:fonts.bodyRegular,color:'#766457',textAlign:'center'},
  footer:{alignItems:'center'},
  dotButton:{width:36,minHeight:44,alignItems:'center',justifyContent:'center'},
  dot:{height:8,borderRadius:4},
  next:{width:'100%',borderRadius:40,flexDirection:'row',alignItems:'center',justifyContent:'center',gap:12,backgroundColor:'#301d15',boxShadow:'0px 8px 18px -10px #582a0cc4'},
  nextText:{fontFamily:fonts.bodySemiBold,fontSize:16,color:'#fffaf0'},
});
