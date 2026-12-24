import { Image, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Text } from '../components';
import { Icon } from '../components/Art';
import { colors as c, gutter, radius } from '../design/theme';
import { articles, type Article } from '../lib/articles';

type Props = {
  saved: string[];
  toggle: (id: string) => void;
  read: (id: string) => void;
};

function ArticleCard({
  article,
  saved,
  toggle,
  read,
  wide = false,
}: Props & { article: Article; wide?: boolean }) {
  const kept = saved.includes(article.id);
  return (
    <View style={[s.card, wide && { width: '100%' }]}>
      <Pressable
        accessibilityRole="button"
        onPress={() => read(article.id)}
        style={s.open}
      >
        <Image source={article.image} style={s.thumb} resizeMode="cover" />
        <View style={{ flex: 1, gap: 4 }}>
          <Text variant="label" numberOfLines={3}>
            {article.title}
          </Text>
          <Text variant="caption" color={c.muted}>
            {article.date}, {article.minutes} min
          </Text>
        </View>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={kept ? 'Retirer des favoris' : 'Garder l’article'}
        accessibilityState={{ selected: kept }}
        onPress={() => toggle(article.id)}
        style={s.bookmark}
      >
        <Icon
          name="bookmark"
          size={22}
          filled={kept}
          color={kept ? c.accent : c.muted}
        />
      </Pressable>
    </View>
  );
}

export function BlogRail(props: Props) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={{ marginHorizontal: -gutter }}
      contentContainerStyle={{ paddingHorizontal: gutter, gap: 12 }}
    >
      {articles.map((article) => (
        <ArticleCard key={article.id} article={article} {...props} />
      ))}
    </ScrollView>
  );
}

export function BlogList(props: Props) {
  return (
    <>
      {articles.map((article) => (
        <ArticleCard key={article.id} wide article={article} {...props} />
      ))}
    </>
  );
}

export function ArticlePage({ id }: { id?: string }) {
  const article = articles.find((item) => item.id === id) ?? articles[0];
  return (
    <>
      <Image source={article.image} style={s.cover} resizeMode="cover" />
      <View style={{ gap: 6 }}>
        <Text accessibilityRole="header" variant="h1">
          {article.title}
        </Text>
        <Text variant="caption" color={c.muted}>
          {article.date}, {article.minutes} min de lecture
        </Text>
      </View>
      {article.body.map((paragraph) => (
        <Text key={paragraph} style={{ lineHeight: 26 }}>
          {paragraph}
        </Text>
      ))}
    </>
  );
}

const s = StyleSheet.create({
  card: {
    width: 310,
    flexDirection: 'row',
    borderRadius: radius.card,
    backgroundColor: c.surface,
  },
  open: {
    flex: 1,
    flexDirection: 'row',
    gap: 14,
    padding: 10,
    alignItems: 'center',
  },
  thumb: { width: 100, height: 84, borderRadius: 14 },
  bookmark: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cover: { width: '100%', height: 220, borderRadius: radius.card },
});
