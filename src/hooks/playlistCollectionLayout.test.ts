import { playlistCollectionLayoutFor } from './playlistCollectionLayout';

jest.mock('@/design', () => ({
    layout: { screenGutter: 16, gutter: { compact: 16, tablet: 32 } },
    space: { xs: 4, sm: 8, md: 12, lg: 16, '2xl': 32 },
    breakpoints: { tabletMinEdge: 600, compactHeight: 480 },
}));

describe('竖屏保持原版', () => {
    it.each([320, 360, 390, 412, 430, 532])(
        '%ddp 竖屏始终两列，不受横屏设置影响',
        width => {
            const layout = playlistCollectionLayoutFor({
                containerWidth: width,
                windowWidth: width,
                windowHeight: 900,
                mode: 'grid6',
            });
            expect(layout.columns).toBe(2);
            expect(layout.mode).toBe('grid6');
        },
    );
});

describe('横屏列数', () => {
    const base = {
        containerWidth: 780,
        windowWidth: 780,
        windowHeight: 360,
    };

    it('原版一行四列', () => {
        expect(
            playlistCollectionLayoutFor({ ...base, mode: 'grid4' }).columns,
        ).toBe(4);
    });

    it('一行五列', () => {
        expect(
            playlistCollectionLayoutFor({ ...base, mode: 'grid5' }).columns,
        ).toBe(5);
    });

    it('一行六列', () => {
        expect(
            playlistCollectionLayoutFor({ ...base, mode: 'grid6' }).columns,
        ).toBe(6);
    });

    it('全列表显示为两列，并保持列表模式', () => {
        const layout = playlistCollectionLayoutFor({
            ...base,
            mode: 'list',
        });
        expect(layout.columns).toBe(2);
        expect(layout.mode).toBe('list');
    });

    it.each(['grid4', 'grid5', 'grid6', 'list'] as const)(
        '宽屏 %s 仍使用用户选择的固定列数',
        mode => {
            const layout = playlistCollectionLayoutFor({
                containerWidth: 1280,
                windowWidth: 1280,
                windowHeight: 800,
                mode,
            });
            expect(layout.columns).toBe(
                mode === 'grid6'
                    ? 6
                    : mode === 'grid5'
                    ? 5
                    : mode === 'grid4'
                    ? 4
                    : 2,
            );
        },
    );
});
