import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {Stage, ShotSpec} from '../style/Stage';
import {AgeStamp, Caption, NotebookInsert, SourceTag, Title} from '../style/Overlays';
import {compileBeat} from './recipes';
import type {Beat, Storyboard} from './types';

export const EP_FPS = 30;

/** Frame boundaries come from ABSOLUTE rounded times, so cuts never drift off the narration. */
export function timeline(sb: Storyboard, fps = EP_FPS) {
  const t0 = sb.beats[0]?.start ?? 0;
  const frames = sb.beats.map((b) => Math.round((b.start - t0) * fps));
  const end = Math.round(((sb.beats[sb.beats.length - 1]?.end ?? 0) - t0) * fps);
  return {from: frames, dur: frames.map((f, i) => (i + 1 < frames.length ? frames[i + 1] : end) - f), total: end};
}

function overlayFor(b: Beat, captions: boolean): React.ReactNode {
  const parts: React.ReactNode[] = [];
  if (b.tag) parts.push(<SourceTag key="tag" text={b.tag} start={4} />);
  if (b.stamp) parts.push(<AgeStamp key="stamp" y={b.stamp.y} m={b.stamp.m} d={b.stamp.d} top="12%" size={44} start={4} />);
  if (b.title) parts.push(<Title key="title" words={b.title.words} hi={b.title.hi} start={6} top="46%" size={44} />);
  if (captions && b.caption) parts.push(<Caption key="cap" text={b.caption} start={2} />);
  return parts.length ? <>{parts}</> : undefined;
}

export const Episode: React.FC<{sb: Storyboard}> = ({sb}) => {
  const fps = sb.fps ?? EP_FPS;
  const tl = timeline(sb, fps);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {sb.audio ? <Audio src={staticFile(sb.audio)} startFrom={Math.round((sb.beats[0]?.start ?? 0) * fps)} /> : null}
      {sb.beats.map((b, i) => {
        const d = Math.max(1, tl.dur[i]);
        return (
          <Sequence key={i} from={tl.from[i]} durationInFrames={d}>
            {b.framing === 'insert' && b.insert ? (
              <NotebookInsert lines={b.insert.lines} dur={d / fps} />
            ) : (
              <Stage shot={{...compileBeat(b, i), dur: d / fps, overlay: overlayFor(b, !!sb.captions)} as ShotSpec} />
            )}
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
