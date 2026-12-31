import React, { useEffect } from 'react';
import { StyleSheet, Text, View, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { cancelAnimation, Easing, useAnimatedProps, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withRepeat, withTiming } from 'react-native-reanimated';
import Svg, { Circle, Defs, Ellipse, LinearGradient as SvgLinearGradient, Path, RadialGradient, Stop, Rect, G } from 'react-native-svg';
import { PhusaLogo } from './PhusaLogo';
import { Icon } from './Icon';
import { AssistantDot } from './AssistantDot';
import { useAppState } from '@/state/AppStateContext';
import { fonts } from '@/theme/tokens';

export type IntroSlide = 'qr' | 'book' | 'ai';
const ACircle = Animated.createAnimatedComponent(Circle);
const APath = Animated.createAnimatedComponent(Path);
const ease = Easing.bezier(.19,.85,.23,1);

// All measurements map to the 10em hero in src/onboarding.css, not a second fixed-size illustration.
function EnterLayer({ children, frame, direction, order = 0, companion = false }: {
  children: React.ReactNode; frame: ViewStyle; direction: number; order?: number; companion?: boolean;
}) {
  const reduced = useReducedMotion();
  const p = useSharedValue(reduced ? 1 : 0);
  const { splashVisible } = useAppState();
  useEffect(() => {
    if (splashVisible) return;
    p.value = reduced ? 1 : withDelay(order * 55, withTiming(1,{duration: companion ? 640 : 570, easing: companion ? Easing.bezier(.2,1.36,.36,1) : ease}));
    return () => cancelAnimation(p);
  },[p,reduced,order,companion,splashVisible]);
  const style=useAnimatedStyle(()=>({
    opacity: Math.min(1,p.value),
    transform:[
      {translateX:direction*(companion?50:42+order*14)*(1-p.value)},
      {translateY:(companion?30:26)*(1-p.value)},
      {rotate:`${(companion?14:order?9:-9)*(1-p.value)}deg`},
      {scale:1-(companion ? .4 : .18)*(1-p.value)}
    ]
  }));
  return <Animated.View style={[s.absolute,frame,style]}>{children}</Animated.View>;
}

function TickBadge({ size, calendar }: { size: number; calendar: boolean }) {
  const reduced=useReducedMotion();
  const p=useSharedValue(reduced?1:0), tick=useSharedValue(reduced?1:0);
  const { splashVisible } = useAppState();
  useEffect(()=>{
    if (splashVisible) return;
    p.value=reduced?1:withDelay(205,withTiming(1,{duration:420,easing:Easing.bezier(.25,1.6,.45,1)}));
    tick.value=reduced?1:withDelay(375,withTiming(1,{duration:290,easing:ease}));
    return ()=>{cancelAnimation(p);cancelAnimation(tick);};
  },[p,tick,reduced,splashVisible]);
  const transform=useAnimatedStyle(()=>({transform:[{scale:p.value},{rotate:`${-25*(1-p.value)}deg`}]}));
  const draw=useAnimatedProps(()=>({strokeDashoffset:40*(1-tick.value)}));
  const d=size*.2;
  return <Animated.View style={[s.badgeShadow,{width:d,height:d,borderRadius:d/2,right:size*(calendar ? .08 : .14),bottom:size*(calendar ? .14 : .17)},transform]}>
    <Svg width={d} height={d} viewBox="0 0 80 80">
      <Defs><RadialGradient id="badge" cx="28%" cy="20%" rx="88%" ry="88%"><Stop offset="0" stopColor="#c8d7a3"/><Stop offset=".6" stopColor="#77945d"/><Stop offset="1" stopColor="#476232"/></RadialGradient></Defs>
      <Circle cx="40" cy="40" r="38.5" fill="url(#badge)" stroke="#d4e5b4" strokeWidth="1.3"/>
      <G transform="translate(11,11) scale(1.21)">
        <APath d="m11 24 9 9 18-19" stroke="#37492466" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" fill="none" transform="translate(0 1.5)" strokeDasharray="40" animatedProps={draw}/>
        <APath d="m11 24 9 9 18-19" stroke="#fffdf2" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" strokeDasharray="40" animatedProps={draw}/>
      </G>
    </Svg>
  </Animated.View>;
}

function DecorativeQr({ size }: {size:number}) {
  return <Svg width={size} height={size} viewBox="0 0 25 25" fill="#301d15">
    <G fill="none" stroke="#301d15" strokeWidth={1.5}>
      <Rect x={1} y={1} width={5.5} height={5.5} rx={1.1}/><Rect x={18.5} y={1} width={5.5} height={5.5} rx={1.1}/><Rect x={1} y={18.5} width={5.5} height={5.5} rx={1.1}/>
    </G>
    <Path d="M2.6 2.6H5V5H2.6zM20 2.6h2.4V5H20zM2.6 20H5v2.4H2.6zM8.5 0h2v3h2v2h-4zM12 0h4v2h-4zM14 3h2v5h-2V6h-1V4h1zM9 6h2v2H9zM0 8.5h2V11H0zM3.5 8.5h4V10H6v1.5H3.5zM9 9h4v2h-2v3H9zM12.5 12h3v-1.5H14V9h4v4.5h-5.5zM19 8.5h2V11h-2zM22 9h3v2h-1v2h-2zM19.5 12H21v3h4v2h-5.5zM0 12h2v2h2v2H0zM5 13h2.5v3H6v-1H5zM9 15h5v2h-2v2H9zM16 15h2v2h-2zM8.5 20h2v2h2v3h-4zM12 20h2v-2h2v4h-4zM14 23h4v2h-4zM17.5 18.5h4V22h-4zM23 18h2v3h-2zM20 23h3v-1h2v3h-5z"/>
  </Svg>;
}

// Batch the repeating ellipse rings into one native path per card instead of 56 SVG nodes.
const STRATA_RINGS=Array.from({length:56},(_,i)=>{
  const rx=(i+1)*5.2, ry=(i+1)*4.7;
  return `M${156-rx},296a${rx},${ry} 0 1,1 ${2*rx},0a${rx},${ry} 0 1,1 ${-2*rx},0Z`;
}).join(' ');
function Strata() {
  return <Svg width="100%" height="100%" viewBox="0 0 186 247" preserveAspectRatio="none" pointerEvents="none" style={StyleSheet.absoluteFill}>
    <Defs><SvgLinearGradient id="strata" gradientUnits="userSpaceOnUse" x1="0" y1="62" x2="0" y2="247"><Stop offset="0" stopColor="#ffe7ba" stopOpacity="0"/><Stop offset="1" stopColor="#ffe7ba" stopOpacity=".41"/></SvgLinearGradient></Defs>
    <Path d={STRATA_RINGS} fill="none" stroke="url(#strata)" strokeWidth=".8"/>
  </Svg>;
}
function PassArt({size,direction}:{size:number;direction:number}) {
  const w=size*.49,h=size*.65,r=size*.063;
  const reduced=useReducedMotion(),shine=useSharedValue(-w*1.4);
  const { splashVisible } = useAppState();
  useEffect(()=>{if(!reduced && !splashVisible)shine.value=withDelay(350,withTiming(w*1.4,{duration:1150,easing:Easing.out(Easing.cubic)}));return ()=>cancelAnimation(shine)},[shine,w,reduced,splashVisible]);
  const glimmer=useAnimatedStyle(()=>({transform:[{translateX:shine.value},{rotate:'20deg'}]}));
  return <>
    <EnterLayer frame={{left:size*.32,top:size*.19,width:w,height:h}} direction={direction}>
      <View style={[s.cardShadow,{width:w,height:h,borderRadius:r,transform:[{rotate:'12deg'}]}]}>
        <LinearGradient colors={['#a57350','#543425','#2e1b13']} locations={[0,.54,1]} start={{x:0,y:0}} end={{x:1,y:1}} style={[s.fill,{borderRadius:r,borderWidth:1.5,borderColor:'#ffffff39'}]}><Strata/></LinearGradient>
      </View>
    </EnterLayer>
    <EnterLayer frame={{left:size*.23,top:size*.15,width:w,height:h}} direction={direction} order={1}>
      <View style={[s.cardShadow,{width:w,height:h,borderRadius:r,transform:[{rotate:'-10deg'}]}]}>
        <LinearGradient colors={['#ffdaae','#f89e65','#db6937','#ee965c']} locations={[0,.42,.85,1]} start={{x:0,y:0}} end={{x:1,y:1}} style={[s.fill,{borderRadius:r,alignItems:'center',justifyContent:'space-evenly',borderWidth:1,borderColor:'#ffddaf'}]}>
          <Strata/>
          <PhusaLogo width={size*.294} color="#301d15"/>
          <View style={{width:w*.71,height:w*.71,backgroundColor:'#fffaf0',borderRadius:size*.038,alignItems:'center',justifyContent:'center',boxShadow:'0 1px 3px #aa4d20'}}>
            <DecorativeQr size={w*.71-size*.07}/>
          </View>
          <Text allowFontScaling={false} style={{fontFamily:fonts.bodyBold,fontSize:size*.028,letterSpacing:size*.005,color:'#301d15'}}>THẺ HỘI VIÊN</Text>
          {!reduced && <Animated.View pointerEvents="none" style={[{position:'absolute',width:w*.6,height:h*1.7,top:-h*.35,left:w*.2},glimmer]}>
            <LinearGradient colors={['#ffffff00','#ffffff50','#ffffff00']} start={{x:0,y:0}} end={{x:1,y:0}} style={{flex:1}}/>
          </Animated.View>}
        </LinearGradient>
      </View>
    </EnterLayer>
    <TickBadge size={size} calendar={false}/>
  </>;
}
function CalendarArt({size,direction}:{size:number;direction:number}) {
  const w=size*.61,h=size*.6,r=size*.063;
  return <>
    <EnterLayer frame={{left:size*.2,top:size*.17,width:w,height:h}} direction={direction}>
      <View style={[s.cardShadow,{width:w,height:h,borderRadius:r,transform:[{rotate:'-7deg'}]}]}>
        <LinearGradient colors={['#fffef7','#ffead6']} style={[s.fill,{borderRadius:r,borderWidth:1,borderColor:'#fff7ec'}]}>
          <LinearGradient colors={['#ffa05e','#c55c2e']} start={{x:0,y:0}} end={{x:1,y:.5}} style={{height:size*.128,alignItems:'center',justifyContent:'center'}}>
            <Text allowFontScaling={false} style={{fontFamily:fonts.displayExtra,fontSize:size*.051,color:'#35251d'}}>Tháng 6</Text>
          </LinearGradient>
          <View style={{marginTop:size*.022,marginHorizontal:size*.018,flexDirection:'row',flexWrap:'wrap'}}>
            {Array.from({length:14},(_,i)=><View key={i} style={{width:'14.2857%',height:size*.074,alignItems:'center',justifyContent:'center'}}>
              <View style={{width:size*.067,height:size*.067,borderRadius:size*.034,alignItems:'center',justifyContent:'center',backgroundColor:i===10?'#df7541':'transparent'}}>
                <Text allowFontScaling={false} style={{fontFamily:fonts.bodySemiBold,fontSize:size*.0355,color:i===10?'white':'#35251d'}}>{8+i}</Text>
              </View>
            </View>)}
          </View>
        </LinearGradient>
      </View>
    </EnterLayer>
    <EnterLayer frame={{left:size*.12,bottom:size*.19,width:size*.67,height:size*.22}} direction={direction} order={1}>
      <View style={[s.cardShadow,{flex:1,borderRadius:r,transform:[{rotate:'4deg'}]}]}>
        <LinearGradient colors={['#79523b','#392014']} start={{x:0,y:0}} end={{x:1,y:1}} style={[s.fill,{borderRadius:r,flexDirection:'row',alignItems:'center',justifyContent:'center',gap:size*.035}]}>
          <Icon name="self_improvement" size={size*.1} color="#f9b07b"/>
          <View><Text allowFontScaling={false} style={{fontFamily:fonts.displayExtra,fontSize:size*.051,color:'#fff7e9'}}>Yoga phục hồi</Text><Text allowFontScaling={false} style={{fontFamily:fonts.bodyRegular,fontSize:size*.036,color:'#fff7e9',marginTop:2}}>18:30 · Studio 1</Text></View>
        </LinearGradient>
      </View>
    </EnterLayer>
    <TickBadge size={size} calendar/>
  </>;
}
function Ornament({size,slide,paused}:{size:number;slide:IntroSlide;paused:boolean}) {
  const reduced=useReducedMotion(),phase=useSharedValue(0);
  useEffect(()=>{
    if(paused)return;
    phase.value=reduced?0:withRepeat(withTiming(1,{duration:4000,easing:Easing.linear}),-1,false);
    return ()=>cancelAnimation(phase);
  },[phase,reduced,paused]);
  // The web particles have a 4-second cycle, offset by -.9s / -2s from the 4.8s card float.
  const copper=useAnimatedProps(()=>({cy:89-(reduced?0:3.04*(1-Math.cos(2*Math.PI*(phase.value+.225))))}));
  const sage=useAnimatedProps(()=>({cy:256.5-(reduced?0:3.04*(1-Math.cos(2*Math.PI*(phase.value+.5))))}));
  const sand=useAnimatedProps(()=>({cy:226.1-(reduced?0:3.04*(1-Math.cos(2*Math.PI*(phase.value+.225))))}));

  return <Svg width={size} height={size} viewBox="0 0 380 380" style={StyleSheet.absoluteFill} pointerEvents="none">
    <Defs>
      <RadialGradient id="shadow" rx="50%" ry="50%"><Stop offset="0" stopColor="#8d3c0a" stopOpacity=".23"/><Stop offset=".7" stopColor="#8d3c0a" stopOpacity="0"/></RadialGradient>
      <RadialGradient id="copper" cx="26%" cy="22%" rx="90%" ry="90%"><Stop offset="0" stopColor="#ffdbad"/><Stop offset=".4" stopColor="#f69354"/><Stop offset=".86" stopColor="#ae4819"/></RadialGradient>
      <RadialGradient id="sage" cx="28%" cy="20%" rx="90%" ry="90%"><Stop offset="0" stopColor="#c8d7a3"/><Stop offset=".6" stopColor="#77945d"/><Stop offset="1" stopColor="#476232"/></RadialGradient>
    </Defs>
    <Ellipse cx="190" cy="353" rx="122" ry="19" fill="url(#shadow)"/>
    {[140.5,163.4,192.8].map((r,i)=><Circle key={r} cx="190" cy="190" r={r} fill="none" stroke="#fffdf5" strokeOpacity={i===2?.43:.67} strokeWidth="1"/>)}
    <ACircle cx="332.5" animatedProps={copper} r="13.3" fill="url(#copper)"/>
    <ACircle cx="43.7" animatedProps={sage} r="9.5" fill="url(#sage)"/>
    <ACircle cx="347.7" animatedProps={sand} r="5.7" fill="#f3b17d"/>
    <G fill="#c66a35">
      <Path transform="translate(26.6 110.2) scale(.266)" d="M50 0 61 33 68 40 100 50 68 60 61 67 50 100 39 67 32 60 0 50 32 40 39 33Z"/>
      <Path transform={`translate(250.8 ${slide==='ai'?19:38}) scale(.152)`} d="M50 0 61 33 68 40 100 50 68 60 61 67 50 100 39 67 32 60 0 50 32 40 39 33Z"/>
    </G>
  </Svg>;
}

const IntroCompanion = React.memo(function IntroCompanion({size,direction}:{size:number;direction:number}) {
  return <EnterLayer frame={{left:size*.14,top:size*.12,width:size*.72,height:size*.72}} direction={direction} companion>
    <AssistantDot size={size*.72} playful awake={false} instanceId="intro-companion"/>
  </EnterLayer>;
});

export function OnboardingArtwork({slide,size,direction,paused=false}:{slide:IntroSlide;size:number;direction:number;paused?:boolean}) {
  const reduced=useReducedMotion(),drift=useSharedValue(0);
  useEffect(()=>{if(paused)return;drift.value=reduced?0:withRepeat(withTiming(-size*.016,{duration:2400,easing:Easing.inOut(Easing.sin)}),-1,true);return ()=>cancelAnimation(drift)},[size,drift,reduced,paused]);
  const float=useAnimatedStyle(()=>({transform:[{translateY:drift.value}]}));
  return <View style={{width:size,height:size}} accessibilityElementsHidden={slide!=='ai'} importantForAccessibility={slide==='ai'?'auto':'no-hide-descendants'}>
    <Ornament size={size} slide={slide} paused={paused}/>
    <Animated.View style={[StyleSheet.absoluteFill,float]}>
      {slide==='qr'?<PassArt size={size} direction={direction}/>:slide==='book'?<CalendarArt size={size} direction={direction}/>:
      <IntroCompanion size={size} direction={direction}/>}
    </Animated.View>
  </View>;
}
const s=StyleSheet.create({
  absolute:{position:'absolute'},
  fill:{flex:1,overflow:'hidden'},
  cardShadow:{boxShadow:'2px 9px 17px #68290045',backgroundColor:'#a57350'},
  badgeShadow:{position:'absolute',boxShadow:'1px 7px 12px #3c190950'},
});
