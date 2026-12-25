import { ListItem } from '@/components/ui/ListItem';
import { MediaCover } from '@/components/ui/MediaCover';
import { Text } from '@/components/ui/Text';

interface PlaylistListRowProps {
    source?: string;
    title: string;
    subtitle?: string;
    onPress: () => void;
}

/** 两列全列表中的紧凑歌单行：固定小封面在左，标题与副标题在右。 */
export function PlaylistListRow({
    source,
    title,
    subtitle,
    onPress,
}: PlaylistListRowProps) {
    return (
        <ListItem
            dense
            leading={
                <MediaCover
                    source={source}
                    fallbackIcon="list-music"
                    size={56}
                />
            }
            title={
                <Text size="md" weight="medium" numberOfLines={1}>
                    {title}
                </Text>
            }
            subtitle={
                subtitle ? (
                    <Text size="sm" color="textSecondary" numberOfLines={1}>
                        {subtitle}
                    </Text>
                ) : undefined
            }
            onPress={onPress}
            accessibilityLabel={title}
        />
    );
}
