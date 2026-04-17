import { PostCard } from "@/components/feed";
import { ErrorView } from "@/components/ui/ErrorView";
import { Loader } from "@/components/ui/Loader";
import { Screen } from "@/components/ui/Screen";
import { useFeed } from "@/hooks/useFeed";
import { feedStore } from "@/stores/feedStore";
import { colors, spacing } from "@/theme/tokens";
import { observer } from "mobx-react-lite";
import React from "react";
import { FlatList, RefreshControl, StyleSheet, Text } from "react-native";

const SCREEN_BACKGROUND = "#EFF2F7";

const FeedScreen = observer(() => {
  const { fetchNextPage, refetch } = useFeed();

  const posts = feedStore.posts;
  const isLoading = feedStore.isLoading;
  const isRefreshing = feedStore.isRefreshing;
  const isLoadingMore = feedStore.isLoadingMore;
  const error = feedStore.error;
  const hasNextPage = feedStore.hasNextPage;

  if (isLoading) {
    return (
      <Screen backgroundColor={SCREEN_BACKGROUND}>
        <Loader fullScreen />
      </Screen>
    );
  }

  if (error) {
    return (
      <Screen backgroundColor={SCREEN_BACKGROUND}>
        <ErrorView
          message="Не удалось загрузить публикации"
          onRetry={refetch}
        />
      </Screen>
    );
  }

  return (
    <Screen backgroundColor={SCREEN_BACKGROUND}>
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={refetch}
            tintColor={colors.primary}
          />
        }
        onEndReached={() => {
          if (hasNextPage && !isLoadingMore) {
            fetchNextPage();
          }
        }}
        onEndReachedThreshold={0.5}
        ListFooterComponent={() =>
          isLoadingMore ? <Loader size="small" /> : null
        }
        renderItem={({ item }) => <PostCard post={item} />}
        ListEmptyComponent={<Text style={styles.empty}>Нет публикаций</Text>}
      />
    </Screen>
  );
});

const styles = StyleSheet.create({
  listContent: {
    paddingTop: spacing.base,
    paddingBottom: spacing.base,
  },
  empty: {
    textAlign: "center",
    marginTop: spacing["3xl"],
    color: colors.text.secondary,
  },
});

export default FeedScreen;
