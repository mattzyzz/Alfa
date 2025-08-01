import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  RefreshControl,
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/store';
import { setActivities, joinActivity, setFilters } from '@/store/slices/gridSlice';
import { Colors } from '@/constants/colors';
import { GridActivity } from '@/types';

const GridScreen = () => {
  const dispatch = useDispatch();
  const { activities, filters, loading } = useSelector((state: RootState) => state.grid);
  const [searchText, setSearchText] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    // Загружаем начальные активности
    loadActivities();
  }, []);

  const loadActivities = () => {
    // Симуляция загрузки данных
    const mockActivities: GridActivity[] = [
      {
        id: '1',
        title: 'Финансовая грамотность: Основы',
        description: 'Изучи основы управления личными финансами и инвестирования',
        type: 'quiz',
        difficulty: 'easy',
        duration: 15,
        participants: 234,
        maxParticipants: 500,
        alfaCoinReward: 25,
        startDate: new Date(),
        endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        status: 'active',
        tags: ['финансы', 'основы'],
        progress: 0,
      },
      {
        id: '2',
        title: 'Дизайн-мышление: Воркшоп',
        description: 'Практический воркшоп по методологии дизайн-мышления',
        type: 'workshop',
        difficulty: 'medium',
        duration: 120,
        participants: 45,
        maxParticipants: 50,
        alfaCoinReward: 100,
        startDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
        endDate: new Date(Date.now() + 9 * 24 * 60 * 60 * 1000),
        status: 'upcoming',
        tags: ['дизайн', 'творчество'],
      },
      {
        id: '3',
        title: 'Карьерный квест: IT-сфера',
        description: 'Пройди квест и узнай больше о карьере в IT',
        type: 'quest',
        difficulty: 'hard',
        duration: 60,
        participants: 156,
        alfaCoinReward: 75,
        startDate: new Date(),
        endDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
        status: 'active',
        tags: ['карьера', 'IT'],
        progress: 30,
      },
    ];
    
    dispatch(setActivities(mockActivities));
  };

  const onRefresh = () => {
    setRefreshing(true);
    loadActivities();
    setTimeout(() => setRefreshing(false), 1000);
  };

  const handleJoinActivity = (activityId: string) => {
    dispatch(joinActivity(activityId));
    // Здесь будет логика присоединения к активности
  };

  const getStatusColor = (status: GridActivity['status']) => {
    switch (status) {
      case 'active':
        return Colors.COMMON.success;
      case 'upcoming':
        return Colors.COMMON.warning;
      case 'completed':
        return Colors.COMMON.gray;
      default:
        return Colors.COMMON.gray;
    }
  };

  const getDifficultyColor = (difficulty: GridActivity['difficulty']) => {
    switch (difficulty) {
      case 'easy':
        return Colors.COMMON.success;
      case 'medium':
        return Colors.COMMON.warning;
      case 'hard':
        return Colors.COMMON.error;
      default:
        return Colors.COMMON.gray;
    }
  };

  const renderActivity = (activity: GridActivity) => (
    <View key={activity.id} style={styles.activityCard}>
      <View style={styles.activityHeader}>
        <Text style={styles.activityTitle}>{activity.title}</Text>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(activity.status) }]}>
          <Text style={styles.statusText}>
            {activity.status === 'active' ? 'Активно' : 
             activity.status === 'upcoming' ? 'Скоро' : 'Завершено'}
          </Text>
        </View>
      </View>
      
      <Text style={styles.activityDescription}>{activity.description}</Text>
      
      <View style={styles.activityMeta}>
        <View style={styles.metaItem}>
          <Text style={styles.metaLabel}>Тип:</Text>
          <Text style={styles.metaValue}>
            {activity.type === 'quiz' ? 'Викторина' :
             activity.type === 'workshop' ? 'Воркшоп' :
             activity.type === 'quest' ? 'Квест' : 'Челлендж'}
          </Text>
        </View>
        
        <View style={styles.metaItem}>
          <Text style={styles.metaLabel}>Сложность:</Text>
          <Text style={[styles.metaValue, { color: getDifficultyColor(activity.difficulty) }]}>
            {activity.difficulty === 'easy' ? 'Легко' :
             activity.difficulty === 'medium' ? 'Средне' : 'Сложно'}
          </Text>
        </View>
        
        <View style={styles.metaItem}>
          <Text style={styles.metaLabel}>Время:</Text>
          <Text style={styles.metaValue}>{activity.duration} мин</Text>
        </View>
      </View>
      
      <View style={styles.activityFooter}>
        <View style={styles.participantsInfo}>
          <Text style={styles.participantsText}>
            {activity.participants} участников
            {activity.maxParticipants && ` / ${activity.maxParticipants}`}
          </Text>
          {activity.progress !== undefined && (
            <View style={styles.progressContainer}>
              <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: `${activity.progress}%` }]} />
              </View>
              <Text style={styles.progressText}>{activity.progress}%</Text>
            </View>
          )}
        </View>
        
        <View style={styles.rewardContainer}>
          <Text style={styles.rewardText}>+{activity.alfaCoinReward}</Text>
          <Text style={styles.coinText}>AlfaCoin</Text>
        </View>
        
        <TouchableOpacity
          style={[
            styles.joinButton,
            activity.status !== 'active' && styles.joinButtonDisabled,
          ]}
          onPress={() => handleJoinActivity(activity.id)}
          disabled={activity.status !== 'active'}
        >
          <Text style={styles.joinButtonText}>
            {activity.progress !== undefined ? 'Продолжить' : 'Участвовать'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const filteredActivities = activities.filter(activity =>
    activity.title.toLowerCase().includes(searchText.toLowerCase()) ||
    activity.description.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Alfa Grid</Text>
        <Text style={styles.headerSubtitle}>Геймифицированное сообщество</Text>
      </View>

      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          value={searchText}
          onChangeText={setSearchText}
          placeholder="Поиск активностей..."
          placeholderTextColor={Colors.GRID.textSecondary}
        />
      </View>

      <ScrollView
        style={styles.content}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {filteredActivities.map(renderActivity)}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.GRID.background,
  },
  header: {
    backgroundColor: Colors.GRID.primary,
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.GRID.secondary,
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: Colors.GRID.secondary,
    opacity: 0.8,
  },
  searchContainer: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  searchInput: {
    backgroundColor: Colors.COMMON.white,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: Colors.GRID.border,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  activityCard: {
    backgroundColor: Colors.COMMON.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: Colors.GRID.border,
  },
  activityHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  activityTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.GRID.text,
    flex: 1,
    marginRight: 8,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusText: {
    color: Colors.COMMON.white,
    fontSize: 12,
    fontWeight: '500',
  },
  activityDescription: {
    fontSize: 14,
    color: Colors.GRID.textSecondary,
    marginBottom: 12,
    lineHeight: 20,
  },
  activityMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  metaItem: {
    flex: 1,
  },
  metaLabel: {
    fontSize: 12,
    color: Colors.GRID.textSecondary,
    marginBottom: 2,
  },
  metaValue: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.GRID.text,
  },
  activityFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  participantsInfo: {
    flex: 1,
  },
  participantsText: {
    fontSize: 12,
    color: Colors.GRID.textSecondary,
    marginBottom: 4,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  progressBar: {
    flex: 1,
    height: 4,
    backgroundColor: Colors.GRID.border,
    borderRadius: 2,
    marginRight: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.GRID.primary,
    borderRadius: 2,
  },
  progressText: {
    fontSize: 12,
    color: Colors.GRID.textSecondary,
    minWidth: 30,
  },
  rewardContainer: {
    alignItems: 'center',
    marginHorizontal: 16,
  },
  rewardText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.COIN.primary,
  },
  coinText: {
    fontSize: 10,
    color: Colors.GRID.textSecondary,
  },
  joinButton: {
    backgroundColor: Colors.GRID.primary,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
  },
  joinButtonDisabled: {
    backgroundColor: Colors.COMMON.gray,
  },
  joinButtonText: {
    color: Colors.COMMON.white,
    fontSize: 14,
    fontWeight: '600',
  },
});

export default GridScreen;