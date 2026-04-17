import { ErrorView } from "@/components/ui/ErrorView";
import { Loader } from "@/components/ui/Loader";
import { Screen } from "@/components/ui/Screen";
import { useFeed } from "@/hooks/useFeed";
import { colors, spacing, typography } from "@/theme/tokens";
import { observer } from "mobx-react-lite";
import React from "react";
import { FlatList, StyleSheet, Text } from "react-native";

const FeedScreen = observer(() => {
  const {
    posts,
    isLoading,
    isRefreshing,
    isLoadingMore,
    error,
    hasNextPage,
    fetchNextPage,
    refetch,
  } = useFeed();

  if (isLoading) {
    return (
      <Screen>
        <Loader fullScreen />
      </Screen>
    );
  }

  if (error) {
    return (
      <Screen>
        <ErrorView
          message="Не удалось загрузить публикации"
          onRetry={refetch}
        />
      </Screen>
    );
  }

  return (
    <Screen>
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        refreshing={isRefreshing}
        onRefresh={refetch}
        onEndReached={() => {
          if (hasNextPage && !isLoadingMore) {
            fetchNextPage();
          }
        }}
        onEndReachedThreshold={0.5}
        ListFooterComponent={() =>
          isLoadingMore ? <Loader size="small" /> : null
        }
        renderItem={({ item }) => (
          <Text style={styles.postTitle}>
            {item.title || `Пост от ${item.author.displayName}`}
          </Text>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Публикаций пока нет</Text>
        }
      />
    </Screen>
  );
});

const styles = StyleSheet.create({
  listContent: {
    padding: spacing.base,
  },
  postTitle: {
    fontSize: typography.sizes.base,
    color: colors.text.primary,
    padding: spacing.base,
    backgroundColor: colors.surface,
    marginBottom: spacing.sm,
    borderRadius: 8,
  },
  emptyText: {
    fontSize: typography.sizes.base,
    color: colors.text.secondary,
    textAlign: "center",
    marginTop: spacing["3xl"],
  },
});

export default FeedScreen;
