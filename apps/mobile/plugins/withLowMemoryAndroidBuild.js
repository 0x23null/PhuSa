const { withGradleProperties } = require('expo/config-plugins');

function setProp(props, key, value) {
  const existing = props.find((p) => p.type === 'property' && p.key === key);
  if (existing) {
    existing.value = value;
  } else {
    props.push({ type: 'property', key, value });
  }
}

module.exports = function withLowMemoryAndroidBuild(config) {
  return withGradleProperties(config, (cfg) => {
    setProp(cfg.modResults, 'org.gradle.parallel', 'false');
    setProp(cfg.modResults, 'org.gradle.workers.max', '1');
    setProp(cfg.modResults, 'org.gradle.jvmargs', '-Xmx3072m -XX:MaxMetaspaceSize=512m');
    setProp(cfg.modResults, 'reactNativeArchitectures', 'arm64-v8a,armeabi-v7a');
    return cfg;
  });
};
