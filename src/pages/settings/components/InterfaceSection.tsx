import { Section } from '@/components/ui/Section';
import { useT } from '@/i18n';

import { ChoiceRow, SwitchRow } from './SettingRows';

/** 界面分区：歌单图标排布与正在播放页的呈现偏好 */
export function InterfaceSection() {
    const t = useT();
    return (
        <Section title={t('settings.interface.section')}>
            <ChoiceRow
                configKey="interface.playlistLayout"
                label={t('settings.interface.playlistLayout')}
                description={t('settings.interface.playlistLayoutHint')}
                options={[
                    {
                        value: 'grid4',
                        label: t(
                            'settings.interface.playlistLayoutOption.grid4',
                        ),
                    },
                    {
                        value: 'grid5',
                        label: t(
                            'settings.interface.playlistLayoutOption.grid5',
                        ),
                    },
                    {
                        value: 'grid6',
                        label: t(
                            'settings.interface.playlistLayoutOption.grid6',
                        ),
                    },
                    {
                        value: 'list',
                        label: t(
                            'settings.interface.playlistLayoutOption.list',
                        ),
                    },
                ]}
            />
            <ChoiceRow
                configKey="musicDetail.defaultView"
                label={t('settings.interface.defaultView')}
                options={[
                    {
                        value: 'cover',
                        label: t('settings.interface.defaultViewOption.cover'),
                    },
                    {
                        value: 'lyric',
                        label: t('settings.interface.defaultViewOption.lyric'),
                    },
                ]}
            />
            <SwitchRow
                configKey="basic.musicDetailAwake"
                label={t('settings.interface.keepScreenAwake')}
            />
        </Section>
    );
}
