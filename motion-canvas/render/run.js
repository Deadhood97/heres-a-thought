// A local, UI-free invocation of the same renderer used by Motion Canvas Studio.
import {Renderer, RendererResult, Vector2} from '@motion-canvas/core';
import project from '/src/project.ts?project';
try {
  const renderer = new Renderer(project);
  const done = new Promise(resolve => renderer.onFinished.subscribe(resolve));
  const settings = project.meta.getFullRenderingSettings();
  console.log('MOTION_RENDER_START', JSON.stringify(settings));
  await renderer.render({
    ...settings,
    name:'motion-canvas-city',
    size:new Vector2(1080,1920),
    fps:30,
    resolutionScale:0.5,
    range:[0,14],
    exporter:{name:'@motion-canvas/ffmpeg',options:{includeAudio:false,fastStart:true}},
  });
  const result=await done;
  console.log('MOTION_RENDER_RESULT', RendererResult[result]);
  document.title=`MOTION_RENDER_RESULT ${RendererResult[result]}`;
} catch (error) {
  console.error('MOTION_RENDER_ERROR', error?.stack || error);
  document.title='MOTION_RENDER_ERROR';
}
