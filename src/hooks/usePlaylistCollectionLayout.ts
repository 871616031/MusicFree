import { useCallback, useMemo, useState } from 'react';
import { useWindowDimensions, type LayoutChangeEvent } from 'react-native';

import { useConfig } from '@/core/config';

import {
    playlistCollectionLayoutFor,
    type PlaylistCollectionLayout,
} from './playlistCollectionLayout';

/** 榜单 / 推荐歌单共用布局：竖屏保持原版，横屏使用用户选择的列数。 */
export function usePlaylistCollectionLayout(): {
    layout: PlaylistCollectionLayout;
    onLayout: (event: LayoutChangeEvent) => void;
} {
    const { width: windowWidth, height: windowHeight } = useWindowDimensions();
    const storedMode = useConfig('interface.playlistLayout');
    const [width, setWidth] = useState(0);

    const onLayout = useCallback((event: LayoutChangeEvent) => {
        const nextWidth = event.nativeEvent.layout.width;
        setWidth(previous => (previous === nextWidth ? previous : nextWidth));
    }, []);

    const layout = useMemo(
        () =>
            playlistCollectionLayoutFor({
                containerWidth: width,
                windowWidth,
                windowHeight,
                mode: storedMode ?? 'grid4',
            }),
        [width, windowWidth, windowHeight, storedMode],
    );

    return { layout, onLayout };
}
