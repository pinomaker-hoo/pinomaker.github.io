---
title: "[ERROR] expo start 에러"
description: "expo init을 사용하여 프로젝트 설치 후 expo start로 프로그램을 실행 시켰더니 위와 같은 에러가 나온다."
pubDate: "2022-05-02T03:49:31+09:00"
category: "F.E/React Native"
tistoryId: 18
---

<blockquote>022-05-02T02:19:44,021: [cli] Failed to open /Users/admin/Library/LaunchAgents/co<a href="http://m.github.facebook.watchman.plist" rel="noopener" target="_blank">m.github.facebook.watchman.plist</a> for write: Permission denied<br/>Fatal error detected at:<br/><br/>0   libfolly.0.58.0-dev.dylib           0x000000010f13832e _ZN5folly10symbolizer17getStackTraceSafeEPmm + 9<br/>1   libfolly.0.58.0-dev.dylib           0x000000010f1396fb _ZN5folly10symbolizer21SafeStackTracePrinter15printStackTraceEb + 63<br/>2   watchman                            0x000000010d02eb06 _ZN8watchman3Log13doLogToStdErrEv + 614<br/>3   watchman                            0x000000010d02c6de _ZN8watchman9Publisher7enqueueEO8json_ref + 578<br/>4   watchman                            0x000000010cf96051 _ZN8watchman3Log3logIJRA16_KcRA4096_cRA13_S2_NSt3__112basic_stringIcNS9_11char_traitsIcEENS9_9allocatorIcEEEERA2_S2_EEEvNS_8LogLevelEDpOT_ + 459<br/>5   watchman                            0x000000010cf8e826 main + 3113<br/>6   dyld                                0x0000000118c4751e start + 462<br/>(safe mode, symbolizer not available)<br/><br/>Watchman:  watchman --no-pretty get-sockname returned with exit code=1, signal=null, stderr= 2022-05-02T02:19:44,021: [cli] Failed to open /Users/admin/Library/LaunchAgents/co<a href="http://m.github.facebook.watchman.plist" rel="noopener" target="_blank">m.github.facebook.watchman.plist</a> for write: Permission denied<br/>Fatal error detected at:<br/>0   libfolly.0.58.0-dev.dylib           0x000000010f13832e _ZN5folly10symbolizer17getStackTraceSafeEPmm + 9<br/>1   libfolly.0.58.0-dev.dylib           0x000000010f1396fb _ZN5folly10symbolizer21SafeStackTracePrinter15printStackTraceEb + 63<br/>2   watchman                            0x000000010d02eb06 _ZN8watchman3Log13doLogToStdErrEv + 614<br/>3   watchman                            0x000000010d02c6de _ZN8watchman9Publisher7enqueueEO8json_ref + 578<br/>4   watchman                            0x000000010cf96051 _ZN8watchman3Log3logIJRA16_KcRA4096_cRA13_S2_NSt3__112basic_stringIcNS9_11char_traitsIcEENS9_9allocatorIcEEEERA2_S2_EEEvNS_8LogLevelEDpOT_ + 459<br/>5   watchman                            0x000000010cf8e826 main + 3113<br/>6   dyld                                0x0000000118c4751e start + 462<br/>(safe mode, symbolizer not available)</blockquote>

<p>expo init을 사용하여 프로젝트 설치 후 expo start로 프로그램을 실행 시켰더니 위와 같은 에러가 나온다.</p>

<h3>해결 방법</h3>

<p>~/Library/LaunchAgents 폴더를 삭제하고 재실행하면 된다.</p>

<hr/>

<p><a href="https://github.com/facebook/react-native/issues/9116" rel="noopener" target="_blank">출처 : https://github.com/facebook/react-native/issues/9116</a></p>
