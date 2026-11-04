gdjs.Main_32menuCode = {};
gdjs.Main_32menuCode.localVariables = [];
gdjs.Main_32menuCode.idToCallbackMap = new Map();
gdjs.Main_32menuCode.GDTitleObjects1= [];
gdjs.Main_32menuCode.GDTitleObjects2= [];
gdjs.Main_32menuCode.GDPlayObjects1= [];
gdjs.Main_32menuCode.GDPlayObjects2= [];
gdjs.Main_32menuCode.GDSettingsObjects1= [];
gdjs.Main_32menuCode.GDSettingsObjects2= [];
gdjs.Main_32menuCode.GDQuitObjects1= [];
gdjs.Main_32menuCode.GDQuitObjects2= [];
gdjs.Main_32menuCode.GDMarker1Objects1= [];
gdjs.Main_32menuCode.GDMarker1Objects2= [];
gdjs.Main_32menuCode.GDMarker2Objects1= [];
gdjs.Main_32menuCode.GDMarker2Objects2= [];
gdjs.Main_32menuCode.GDSoundObjects1= [];
gdjs.Main_32menuCode.GDSoundObjects2= [];
gdjs.Main_32menuCode.GDMusicObjects1= [];
gdjs.Main_32menuCode.GDMusicObjects2= [];
gdjs.Main_32menuCode.GDBackObjects1= [];
gdjs.Main_32menuCode.GDBackObjects2= [];
gdjs.Main_32menuCode.GDSound_9595SliderObjects1= [];
gdjs.Main_32menuCode.GDSound_9595SliderObjects2= [];
gdjs.Main_32menuCode.GDMusic_9595SliderObjects1= [];
gdjs.Main_32menuCode.GDMusic_9595SliderObjects2= [];
gdjs.Main_32menuCode.GDBackgroundObjects1= [];
gdjs.Main_32menuCode.GDBackgroundObjects2= [];


gdjs.Main_32menuCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Marker1"), gdjs.Main_32menuCode.GDMarker1Objects1);
gdjs.copyArray(runtimeScene.getObjects("Marker2"), gdjs.Main_32menuCode.GDMarker2Objects1);
{for(var i = 0, len = gdjs.Main_32menuCode.GDMarker1Objects1.length ;i < len;++i) {
    gdjs.Main_32menuCode.GDMarker1Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Main_32menuCode.GDMarker2Objects1.length ;i < len;++i) {
    gdjs.Main_32menuCode.GDMarker2Objects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Settings"), gdjs.Main_32menuCode.GDSettingsObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Main_32menuCode.GDSettingsObjects1.length;i<l;++i) {
    if ( gdjs.Main_32menuCode.GDSettingsObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Main_32menuCode.GDSettingsObjects1[k] = gdjs.Main_32menuCode.GDSettingsObjects1[i];
        ++k;
    }
}
gdjs.Main_32menuCode.GDSettingsObjects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Marker2"), gdjs.Main_32menuCode.GDMarker2Objects1);
{gdjs.evtTools.tween.tweenCamera2(runtimeScene, "CameraMove", (( gdjs.Main_32menuCode.GDMarker2Objects1.length === 0 ) ? 0 :gdjs.Main_32menuCode.GDMarker2Objects1[0].getCenterXInScene()), gdjs.evtTools.camera.getCameraY(runtimeScene, "", 0), "", "easeInOutQuad", 0.25);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Back"), gdjs.Main_32menuCode.GDBackObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Main_32menuCode.GDBackObjects1.length;i<l;++i) {
    if ( gdjs.Main_32menuCode.GDBackObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Main_32menuCode.GDBackObjects1[k] = gdjs.Main_32menuCode.GDBackObjects1[i];
        ++k;
    }
}
gdjs.Main_32menuCode.GDBackObjects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Marker1"), gdjs.Main_32menuCode.GDMarker1Objects1);
{gdjs.evtTools.tween.tweenCamera2(runtimeScene, "CameraMove", (( gdjs.Main_32menuCode.GDMarker1Objects1.length === 0 ) ? 0 :gdjs.Main_32menuCode.GDMarker1Objects1[0].getCenterXInScene()), gdjs.evtTools.camera.getCameraY(runtimeScene, "", 0), "", "easeInOutQuad", 0.25);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Play"), gdjs.Main_32menuCode.GDPlayObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Main_32menuCode.GDPlayObjects1.length;i<l;++i) {
    if ( gdjs.Main_32menuCode.GDPlayObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Main_32menuCode.GDPlayObjects1[k] = gdjs.Main_32menuCode.GDPlayObjects1[i];
        ++k;
    }
}
gdjs.Main_32menuCode.GDPlayObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Untitled scene", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Quit"), gdjs.Main_32menuCode.GDQuitObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Main_32menuCode.GDQuitObjects1.length;i<l;++i) {
    if ( gdjs.Main_32menuCode.GDQuitObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Main_32menuCode.GDQuitObjects1[k] = gdjs.Main_32menuCode.GDQuitObjects1[i];
        ++k;
    }
}
gdjs.Main_32menuCode.GDQuitObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.stopGame(runtimeScene);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Sound_Slider"), gdjs.Main_32menuCode.GDSound_9595SliderObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Main_32menuCode.GDSound_9595SliderObjects1.length;i<l;++i) {
    if ( gdjs.Main_32menuCode.GDSound_9595SliderObjects1[i].IsBeingDragged(null) ) {
        isConditionTrue_0 = true;
        gdjs.Main_32menuCode.GDSound_9595SliderObjects1[k] = gdjs.Main_32menuCode.GDSound_9595SliderObjects1[i];
        ++k;
    }
}
gdjs.Main_32menuCode.GDSound_9595SliderObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Main_32menuCode.GDSound_9595SliderObjects1 */
{runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Sound ").setNumber((( gdjs.Main_32menuCode.GDSound_9595SliderObjects1.length === 0 ) ? 0 :gdjs.Main_32menuCode.GDSound_9595SliderObjects1[0].Value(null)));
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Music_Slider"), gdjs.Main_32menuCode.GDMusic_9595SliderObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Main_32menuCode.GDMusic_9595SliderObjects1.length;i<l;++i) {
    if ( gdjs.Main_32menuCode.GDMusic_9595SliderObjects1[i].IsBeingDragged(null) ) {
        isConditionTrue_0 = true;
        gdjs.Main_32menuCode.GDMusic_9595SliderObjects1[k] = gdjs.Main_32menuCode.GDMusic_9595SliderObjects1[i];
        ++k;
    }
}
gdjs.Main_32menuCode.GDMusic_9595SliderObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Main_32menuCode.GDMusic_9595SliderObjects1 */
{runtimeScene.getGame().getVariables().getFromIndex(0).getChild("Music").setNumber((( gdjs.Main_32menuCode.GDMusic_9595SliderObjects1.length === 0 ) ? 0 :gdjs.Main_32menuCode.GDMusic_9595SliderObjects1[0].Value(null)));
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Back"), gdjs.Main_32menuCode.GDBackObjects1);
gdjs.copyArray(runtimeScene.getObjects("Play"), gdjs.Main_32menuCode.GDPlayObjects1);
gdjs.copyArray(runtimeScene.getObjects("Quit"), gdjs.Main_32menuCode.GDQuitObjects1);
gdjs.copyArray(runtimeScene.getObjects("Settings"), gdjs.Main_32menuCode.GDSettingsObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Main_32menuCode.GDPlayObjects1.length;i<l;++i) {
    if ( gdjs.Main_32menuCode.GDPlayObjects1[i].getBehavior("ButtonFSM").IsHovered(null) ) {
        isConditionTrue_0 = true;
        gdjs.Main_32menuCode.GDPlayObjects1[k] = gdjs.Main_32menuCode.GDPlayObjects1[i];
        ++k;
    }
}
gdjs.Main_32menuCode.GDPlayObjects1.length = k;
for (var i = 0, k = 0, l = gdjs.Main_32menuCode.GDSettingsObjects1.length;i<l;++i) {
    if ( gdjs.Main_32menuCode.GDSettingsObjects1[i].getBehavior("ButtonFSM").IsHovered(null) ) {
        isConditionTrue_0 = true;
        gdjs.Main_32menuCode.GDSettingsObjects1[k] = gdjs.Main_32menuCode.GDSettingsObjects1[i];
        ++k;
    }
}
gdjs.Main_32menuCode.GDSettingsObjects1.length = k;
for (var i = 0, k = 0, l = gdjs.Main_32menuCode.GDQuitObjects1.length;i<l;++i) {
    if ( gdjs.Main_32menuCode.GDQuitObjects1[i].getBehavior("ButtonFSM").IsHovered(null) ) {
        isConditionTrue_0 = true;
        gdjs.Main_32menuCode.GDQuitObjects1[k] = gdjs.Main_32menuCode.GDQuitObjects1[i];
        ++k;
    }
}
gdjs.Main_32menuCode.GDQuitObjects1.length = k;
for (var i = 0, k = 0, l = gdjs.Main_32menuCode.GDBackObjects1.length;i<l;++i) {
    if ( gdjs.Main_32menuCode.GDBackObjects1[i].getBehavior("ButtonFSM").IsHovered(null) ) {
        isConditionTrue_0 = true;
        gdjs.Main_32menuCode.GDBackObjects1[k] = gdjs.Main_32menuCode.GDBackObjects1[i];
        ++k;
    }
}
gdjs.Main_32menuCode.GDBackObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(16335316);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Main_32menuCode.GDBackObjects1 */
/* Reuse gdjs.Main_32menuCode.GDPlayObjects1 */
/* Reuse gdjs.Main_32menuCode.GDQuitObjects1 */
/* Reuse gdjs.Main_32menuCode.GDSettingsObjects1 */
{for(var i = 0, len = gdjs.Main_32menuCode.GDPlayObjects1.length ;i < len;++i) {
    gdjs.Main_32menuCode.GDPlayObjects1[i].getBehavior("Effect").enableEffect("Effect", true);
}
for(var i = 0, len = gdjs.Main_32menuCode.GDSettingsObjects1.length ;i < len;++i) {
    gdjs.Main_32menuCode.GDSettingsObjects1[i].getBehavior("Effect").enableEffect("Effect", true);
}
for(var i = 0, len = gdjs.Main_32menuCode.GDQuitObjects1.length ;i < len;++i) {
    gdjs.Main_32menuCode.GDQuitObjects1[i].getBehavior("Effect").enableEffect("Effect", true);
}
for(var i = 0, len = gdjs.Main_32menuCode.GDBackObjects1.length ;i < len;++i) {
    gdjs.Main_32menuCode.GDBackObjects1[i].getBehavior("Effect").enableEffect("Effect", true);
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "New sound effect2", false, 50, 1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Back"), gdjs.Main_32menuCode.GDBackObjects1);
gdjs.copyArray(runtimeScene.getObjects("Play"), gdjs.Main_32menuCode.GDPlayObjects1);
gdjs.copyArray(runtimeScene.getObjects("Quit"), gdjs.Main_32menuCode.GDQuitObjects1);
gdjs.copyArray(runtimeScene.getObjects("Settings"), gdjs.Main_32menuCode.GDSettingsObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Main_32menuCode.GDPlayObjects1.length;i<l;++i) {
    if ( !(gdjs.Main_32menuCode.GDPlayObjects1[i].getBehavior("ButtonFSM").IsHovered(null)) ) {
        isConditionTrue_0 = true;
        gdjs.Main_32menuCode.GDPlayObjects1[k] = gdjs.Main_32menuCode.GDPlayObjects1[i];
        ++k;
    }
}
gdjs.Main_32menuCode.GDPlayObjects1.length = k;
for (var i = 0, k = 0, l = gdjs.Main_32menuCode.GDSettingsObjects1.length;i<l;++i) {
    if ( !(gdjs.Main_32menuCode.GDSettingsObjects1[i].getBehavior("ButtonFSM").IsHovered(null)) ) {
        isConditionTrue_0 = true;
        gdjs.Main_32menuCode.GDSettingsObjects1[k] = gdjs.Main_32menuCode.GDSettingsObjects1[i];
        ++k;
    }
}
gdjs.Main_32menuCode.GDSettingsObjects1.length = k;
for (var i = 0, k = 0, l = gdjs.Main_32menuCode.GDQuitObjects1.length;i<l;++i) {
    if ( !(gdjs.Main_32menuCode.GDQuitObjects1[i].getBehavior("ButtonFSM").IsHovered(null)) ) {
        isConditionTrue_0 = true;
        gdjs.Main_32menuCode.GDQuitObjects1[k] = gdjs.Main_32menuCode.GDQuitObjects1[i];
        ++k;
    }
}
gdjs.Main_32menuCode.GDQuitObjects1.length = k;
for (var i = 0, k = 0, l = gdjs.Main_32menuCode.GDBackObjects1.length;i<l;++i) {
    if ( !(gdjs.Main_32menuCode.GDBackObjects1[i].getBehavior("ButtonFSM").IsHovered(null)) ) {
        isConditionTrue_0 = true;
        gdjs.Main_32menuCode.GDBackObjects1[k] = gdjs.Main_32menuCode.GDBackObjects1[i];
        ++k;
    }
}
gdjs.Main_32menuCode.GDBackObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Main_32menuCode.GDBackObjects1 */
/* Reuse gdjs.Main_32menuCode.GDPlayObjects1 */
/* Reuse gdjs.Main_32menuCode.GDQuitObjects1 */
/* Reuse gdjs.Main_32menuCode.GDSettingsObjects1 */
{for(var i = 0, len = gdjs.Main_32menuCode.GDPlayObjects1.length ;i < len;++i) {
    gdjs.Main_32menuCode.GDPlayObjects1[i].getBehavior("Effect").enableEffect("Effect", false);
}
for(var i = 0, len = gdjs.Main_32menuCode.GDSettingsObjects1.length ;i < len;++i) {
    gdjs.Main_32menuCode.GDSettingsObjects1[i].getBehavior("Effect").enableEffect("Effect", false);
}
for(var i = 0, len = gdjs.Main_32menuCode.GDQuitObjects1.length ;i < len;++i) {
    gdjs.Main_32menuCode.GDQuitObjects1[i].getBehavior("Effect").enableEffect("Effect", false);
}
for(var i = 0, len = gdjs.Main_32menuCode.GDBackObjects1.length ;i < len;++i) {
    gdjs.Main_32menuCode.GDBackObjects1[i].getBehavior("Effect").enableEffect("Effect", false);
}
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.Main_32menuCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Main_32menuCode.GDTitleObjects1.length = 0;
gdjs.Main_32menuCode.GDTitleObjects2.length = 0;
gdjs.Main_32menuCode.GDPlayObjects1.length = 0;
gdjs.Main_32menuCode.GDPlayObjects2.length = 0;
gdjs.Main_32menuCode.GDSettingsObjects1.length = 0;
gdjs.Main_32menuCode.GDSettingsObjects2.length = 0;
gdjs.Main_32menuCode.GDQuitObjects1.length = 0;
gdjs.Main_32menuCode.GDQuitObjects2.length = 0;
gdjs.Main_32menuCode.GDMarker1Objects1.length = 0;
gdjs.Main_32menuCode.GDMarker1Objects2.length = 0;
gdjs.Main_32menuCode.GDMarker2Objects1.length = 0;
gdjs.Main_32menuCode.GDMarker2Objects2.length = 0;
gdjs.Main_32menuCode.GDSoundObjects1.length = 0;
gdjs.Main_32menuCode.GDSoundObjects2.length = 0;
gdjs.Main_32menuCode.GDMusicObjects1.length = 0;
gdjs.Main_32menuCode.GDMusicObjects2.length = 0;
gdjs.Main_32menuCode.GDBackObjects1.length = 0;
gdjs.Main_32menuCode.GDBackObjects2.length = 0;
gdjs.Main_32menuCode.GDSound_9595SliderObjects1.length = 0;
gdjs.Main_32menuCode.GDSound_9595SliderObjects2.length = 0;
gdjs.Main_32menuCode.GDMusic_9595SliderObjects1.length = 0;
gdjs.Main_32menuCode.GDMusic_9595SliderObjects2.length = 0;
gdjs.Main_32menuCode.GDBackgroundObjects1.length = 0;
gdjs.Main_32menuCode.GDBackgroundObjects2.length = 0;

gdjs.Main_32menuCode.eventsList0(runtimeScene);
gdjs.Main_32menuCode.GDTitleObjects1.length = 0;
gdjs.Main_32menuCode.GDTitleObjects2.length = 0;
gdjs.Main_32menuCode.GDPlayObjects1.length = 0;
gdjs.Main_32menuCode.GDPlayObjects2.length = 0;
gdjs.Main_32menuCode.GDSettingsObjects1.length = 0;
gdjs.Main_32menuCode.GDSettingsObjects2.length = 0;
gdjs.Main_32menuCode.GDQuitObjects1.length = 0;
gdjs.Main_32menuCode.GDQuitObjects2.length = 0;
gdjs.Main_32menuCode.GDMarker1Objects1.length = 0;
gdjs.Main_32menuCode.GDMarker1Objects2.length = 0;
gdjs.Main_32menuCode.GDMarker2Objects1.length = 0;
gdjs.Main_32menuCode.GDMarker2Objects2.length = 0;
gdjs.Main_32menuCode.GDSoundObjects1.length = 0;
gdjs.Main_32menuCode.GDSoundObjects2.length = 0;
gdjs.Main_32menuCode.GDMusicObjects1.length = 0;
gdjs.Main_32menuCode.GDMusicObjects2.length = 0;
gdjs.Main_32menuCode.GDBackObjects1.length = 0;
gdjs.Main_32menuCode.GDBackObjects2.length = 0;
gdjs.Main_32menuCode.GDSound_9595SliderObjects1.length = 0;
gdjs.Main_32menuCode.GDSound_9595SliderObjects2.length = 0;
gdjs.Main_32menuCode.GDMusic_9595SliderObjects1.length = 0;
gdjs.Main_32menuCode.GDMusic_9595SliderObjects2.length = 0;
gdjs.Main_32menuCode.GDBackgroundObjects1.length = 0;
gdjs.Main_32menuCode.GDBackgroundObjects2.length = 0;


return;

}

gdjs['Main_32menuCode'] = gdjs.Main_32menuCode;
