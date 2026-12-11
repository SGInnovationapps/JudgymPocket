// Copyright (c) Meta Platforms, Inc. and affiliates.
// `astryx template blank` から作成。JudgymPocket の新 UI の入口（動画を選ぶ前の画面）。

import {useState} from 'react';
import {Layout, LayoutContent} from '@astryxdesign/core/Layout';
import {Text} from '@astryxdesign/core/Text';
import {EmptyState} from '@astryxdesign/core/EmptyState';
import {FileInput} from '@astryxdesign/core/FileInput';

export default function App() {
  const [video, setVideo] = useState<File | null>(null);

  return (
    <Layout
      padding={2}
      content={
        <LayoutContent role="main">
          <Text as="h1" type="large">
            JudgymPocket
          </Text>
          <EmptyState
            headingLevel={2}
            title={video ? video.name : '演技動画を選んでください'}
            description={
              video
                ? '再生と採点の画面はこれから Astryx で作ります。'
                : '再生しながら減点ボタンで採点し、スタンプ入りの動画を書き出せます。'
            }
            actions={
              <FileInput
                label="演技動画"
                isLabelHidden
                accept="video/*"
                mode="dropzone"
                placeholder="動画を選ぶ"
                value={video}
                onChange={files => setVideo(Array.isArray(files) ? files[0] ?? null : files)}
              />
            }
          />
        </LayoutContent>
      }
    />
  );
}
