import { fullWidthGridColumnsFor } from './useGridColumns';

export type PlaylistLayoutMode = 'grid4' | 'grid5' | 'grid6' | 'list';

export interface PlaylistCollectionLayout {
    columns: number;
    mode: PlaylistLayoutMode;
}

interface PlaylistCollectionLayoutInput {
    containerWidth: number;
    windowWidth: number;
    windowHeight: number;
    mode: PlaylistLayoutMode;
}

/** 竖屏沿用原版两列网格；横屏只切换 5 列、6 列或两列全列表。 */
export function playlistCollectionLayoutFor({
    containerWidth,
    windowWidth,
    windowHeight,
    mode,
}: PlaylistCollectionLayoutInput): PlaylistCollectionLayout {
    if (windowWidth <= windowHeight) {
        return {
            columns: fullWidthGridColumnsFor(
                containerWidth,
                windowWidth,
                windowHeight,
                200,
                2,
            ),
            mode,
        };
    }

    return {
        columns:
            mode === 'grid6'
                ? 6
                : mode === 'grid5'
                ? 5
                : mode === 'grid4'
                ? 4
                : 2,
        mode,
    };
}
