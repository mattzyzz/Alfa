import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  Modal,
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/store';
import { setBalance, setTransactions, earnCoins } from '@/store/slices/alfaCoinSlice';
import { Colors } from '@/constants/colors';
import { AlfaCoinTransaction } from '@/types';

const WalletScreen = () => {
  const dispatch = useDispatch();
  const { balance, transactions, monthlyEarnings, yearlyEarnings, top100Rank } = useSelector(
    (state: RootState) => state.alfaCoin
  );
  const [refreshing, setRefreshing] = useState(false);
  const [showSpendModal, setShowSpendModal] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'history' | 'leaderboard'>('overview');

  useEffect(() => {
    loadWalletData();
  }, []);

  const loadWalletData = () => {
    // Симуляция загрузки данных кошелька
    dispatch(setBalance(1250));
    
    const mockTransactions: AlfaCoinTransaction[] = [
      {
        id: '1',
        userId: 'user1',
        amount: 25,
        type: 'earn',
        source: 'ai_test',
        description: 'Прохождение еженедельного теста по финансам',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      },
      {
        id: '2',
        userId: 'user1',
        amount: 100,
        type: 'earn',
        source: 'grid_activity',
        description: 'Участие в воркшопе "Дизайн-мышление"',
        timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
      },
      {
        id: '3',
        userId: 'user1',
        amount: 50,
        type: 'spend',
        source: 'purchase',
        description: 'Консультация с ментором',
        timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      },
      {
        id: '4',
        userId: 'user1',
        amount: 75,
        type: 'earn',
        source: 'challenge',
        description: 'Выполнение челленджа "30 дней финансовой дисциплины"',
        timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      },
      {
        id: '5',
        userId: 'user1',
        amount: 50,
        type: 'earn',
        source: 'profile_completion',
        description: '100% заполнение профиля',
        timestamp: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      },
    ];
    
    dispatch(setTransactions(mockTransactions));
  };

  const onRefresh = () => {
    setRefreshing(true);
    loadWalletData();
    setTimeout(() => setRefreshing(false), 1000);
  };

  const getTransactionIcon = (source: AlfaCoinTransaction['source']) => {
    switch (source) {
      case 'ai_test':
        return '🧠';
      case 'grid_activity':
        return '🎮';
      case 'profile_completion':
        return '📋';
      case 'challenge':
        return '🏆';
      case 'purchase':
        return '🛒';
      default:
        return '💰';
    }
  };

  const getSourceName = (source: AlfaCoinTransaction['source']) => {
    switch (source) {
      case 'ai_test':
        return 'AI Тест';
      case 'grid_activity':
        return 'Grid Активность';
      case 'profile_completion':
        return 'Профиль';
      case 'challenge':
        return 'Челлендж';
      case 'purchase':
        return 'Покупка';
      default:
        return 'Другое';
    }
  };

  const renderOverviewTab = () => (
    <ScrollView style={styles.tabContent} showsVerticalScrollIndicator={false}>
      <View style={styles.balanceCard}>
        <Text style={styles.balanceLabel}>Твой баланс</Text>
        <Text style={styles.balanceAmount}>{balance.toLocaleString()}</Text>
        <Text style={styles.balanceCurrency}>AlfaCoin</Text>
        
        {top100Rank && (
          <View style={styles.top100Badge}>
            <Text style={styles.top100Text}>🏆 TOP-100 #{top100Rank}</Text>
          </View>
        )}
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{monthlyEarnings}</Text>
          <Text style={styles.statLabel}>За месяц</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{yearlyEarnings}</Text>
          <Text style={styles.statLabel}>За год</Text>
        </View>
      </View>

      <View style={styles.actionsContainer}>
        <TouchableOpacity style={styles.actionButton} onPress={() => setShowSpendModal(true)}>
          <Text style={styles.actionButtonText}>💸 Потратить</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionButtonText}>📊 Аналитика</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Как заработать больше?</Text>
        <View style={styles.earnTipCard}>
          <Text style={styles.earnTipIcon}>🧠</Text>
          <View style={styles.earnTipContent}>
            <Text style={styles.earnTipTitle}>Еженедельные тесты AI</Text>
            <Text style={styles.earnTipDescription}>5-25 AlfaCoin за тест</Text>
          </View>
        </View>
        <View style={styles.earnTipCard}>
          <Text style={styles.earnTipIcon}>🎮</Text>
          <View style={styles.earnTipContent}>
            <Text style={styles.earnTipTitle}>Участие в Grid активностях</Text>
            <Text style={styles.earnTipDescription}>25-100 AlfaCoin за активность</Text>
          </View>
        </View>
        <View style={styles.earnTipCard}>
          <Text style={styles.earnTipIcon}>🏆</Text>
          <View style={styles.earnTipContent}>
            <Text style={styles.earnTipTitle}>Выполнение челленджей</Text>
            <Text style={styles.earnTipDescription}>50-200 AlfaCoin за челлендж</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );

  const renderHistoryTab = () => (
    <ScrollView style={styles.tabContent} showsVerticalScrollIndicator={false}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>История транзакций</Text>
        {transactions.map((transaction) => (
          <View key={transaction.id} style={styles.transactionCard}>
            <View style={styles.transactionIcon}>
              <Text style={styles.transactionIconText}>
                {getTransactionIcon(transaction.source)}
              </Text>
            </View>
            <View style={styles.transactionInfo}>
              <Text style={styles.transactionDescription}>{transaction.description}</Text>
              <Text style={styles.transactionSource}>{getSourceName(transaction.source)}</Text>
              <Text style={styles.transactionDate}>
                {transaction.timestamp.toLocaleDateString('ru-RU', {
                  day: '2-digit',
                  month: '2-digit',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </Text>
            </View>
            <View style={styles.transactionAmount}>
              <Text style={[
                styles.transactionAmountText,
                transaction.type === 'earn' ? styles.earnAmount : styles.spendAmount,
              ]}>
                {transaction.type === 'earn' ? '+' : '-'}{transaction.amount}
              </Text>
              <Text style={styles.transactionCurrency}>AlfaCoin</Text>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );

  const renderLeaderboardTab = () => (
    <ScrollView style={styles.tabContent} showsVerticalScrollIndicator={false}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>TOP-100 Club</Text>
        <Text style={styles.sectionDescription}>
          Лучшие пользователи по заработку AlfaCoin за месяц
        </Text>
        
        {/* Симуляция топа пользователей */}
        {[
          { rank: 1, name: 'Анна К.', coins: 2850, isCurrentUser: false },
          { rank: 2, name: 'Максим П.', coins: 2640, isCurrentUser: false },
          { rank: 3, name: 'Елена С.', coins: 2420, isCurrentUser: false },
          { rank: 15, name: 'Ты', coins: 1250, isCurrentUser: true },
        ].map((user) => (
          <View key={user.rank} style={[
            styles.leaderboardCard,
            user.isCurrentUser && styles.currentUserCard,
          ]}>
            <View style={styles.leaderboardRank}>
              <Text style={[
                styles.leaderboardRankText,
                user.rank <= 3 && styles.topRankText,
              ]}>
                #{user.rank}
              </Text>
            </View>
            <View style={styles.leaderboardInfo}>
              <Text style={[
                styles.leaderboardName,
                user.isCurrentUser && styles.currentUserName,
              ]}>
                {user.name}
              </Text>
            </View>
            <View style={styles.leaderboardCoins}>
              <Text style={styles.leaderboardCoinsText}>{user.coins.toLocaleString()}</Text>
              <Text style={styles.leaderboardCoinsCurrency}>AlfaCoin</Text>
            </View>
            {user.rank <= 3 && (
              <Text style={styles.medalIcon}>
                {user.rank === 1 ? '🥇' : user.rank === 2 ? '🥈' : '🥉'}
              </Text>
            )}
          </View>
        ))}
        
        <View style={styles.leaderboardNote}>
          <Text style={styles.leaderboardNoteText}>
            💡 Попади в TOP-100 и получи эксклюзивные привилегии!
          </Text>
        </View>
      </View>
    </ScrollView>
  );

  const renderSpendModal = () => (
    <Modal
      visible={showSpendModal}
      transparent
      animationType="slide"
      onRequestClose={() => setShowSpendModal(false)}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <Text style={styles.modalTitle}>Как потратить AlfaCoin?</Text>
          
          <View style={styles.spendOption}>
            <Text style={styles.spendOptionIcon}>👨‍🏫</Text>
            <View style={styles.spendOptionInfo}>
              <Text style={styles.spendOptionTitle}>Консультация с ментором</Text>
              <Text style={styles.spendOptionPrice}>50 AlfaCoin</Text>
            </View>
          </View>
          
          <View style={styles.spendOption}>
            <Text style={styles.spendOptionIcon}>📚</Text>
            <View style={styles.spendOptionInfo}>
              <Text style={styles.spendOptionTitle}>Образовательный курс</Text>
              <Text style={styles.spendOptionPrice}>100-300 AlfaCoin</Text>
            </View>
          </View>
          
          <View style={styles.spendOption}>
            <Text style={styles.spendOptionIcon}>🎫</Text>
            <View style={styles.spendOptionInfo}>
              <Text style={styles.spendOptionTitle}>Билет на офлайн-ивент</Text>
              <Text style={styles.spendOptionPrice}>200 AlfaCoin</Text>
            </View>
          </View>
          
          <View style={styles.spendOption}>
            <Text style={styles.spendOptionIcon}>💳</Text>
            <View style={styles.spendOptionInfo}>
              <Text style={styles.spendOptionTitle}>Удвоенный кэшбэк</Text>
              <Text style={styles.spendOptionPrice}>150 AlfaCoin/месяц</Text>
            </View>
          </View>
          
          <TouchableOpacity
            style={styles.modalCloseButton}
            onPress={() => setShowSpendModal(false)}
          >
            <Text style={styles.modalCloseButtonText}>Закрыть</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Alfa Coin</Text>
        <Text style={styles.headerSubtitle}>Твоя внутренняя валюта</Text>
      </View>

      <View style={styles.tabBar}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'overview' && styles.activeTab]}
          onPress={() => setActiveTab('overview')}
        >
          <Text style={[styles.tabText, activeTab === 'overview' && styles.activeTabText]}>
            Обзор
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'history' && styles.activeTab]}
          onPress={() => setActiveTab('history')}
        >
          <Text style={[styles.tabText, activeTab === 'history' && styles.activeTabText]}>
            История
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'leaderboard' && styles.activeTab]}
          onPress={() => setActiveTab('leaderboard')}
        >
          <Text style={[styles.tabText, activeTab === 'leaderboard' && styles.activeTabText]}>
            Рейтинг
          </Text>
        </TouchableOpacity>
      </View>

      <RefreshControl refreshing={refreshing} onRefresh={onRefresh}>
        {activeTab === 'overview' && renderOverviewTab()}
        {activeTab === 'history' && renderHistoryTab()}
        {activeTab === 'leaderboard' && renderLeaderboardTab()}
      </RefreshControl>

      {renderSpendModal()}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.COIN.background,
  },
  header: {
    backgroundColor: Colors.COIN.primary,
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.COIN.secondary,
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: Colors.COIN.secondary,
    opacity: 0.8,
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: Colors.COMMON.white,
    borderBottomWidth: 1,
    borderBottomColor: Colors.COIN.border,
  },
  tab: {
    flex: 1,
    paddingVertical: 16,
    alignItems: 'center',
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: Colors.COIN.primary,
  },
  tabText: {
    fontSize: 16,
    color: Colors.COIN.textSecondary,
  },
  activeTabText: {
    color: Colors.COIN.primary,
    fontWeight: '600',
  },
  tabContent: {
    flex: 1,
    paddingHorizontal: 16,
  },
  balanceCard: {
    backgroundColor: Colors.COMMON.white,
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    marginVertical: 16,
    borderWidth: 1,
    borderColor: Colors.COIN.border,
  },
  balanceLabel: {
    fontSize: 16,
    color: Colors.COIN.textSecondary,
    marginBottom: 8,
  },
  balanceAmount: {
    fontSize: 48,
    fontWeight: 'bold',
    color: Colors.COIN.primary,
    marginBottom: 4,
  },
  balanceCurrency: {
    fontSize: 18,
    color: Colors.COIN.textSecondary,
    marginBottom: 16,
  },
  top100Badge: {
    backgroundColor: Colors.COIN.primary,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  top100Text: {
    color: Colors.COIN.secondary,
    fontSize: 14,
    fontWeight: '600',
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  statCard: {
    flex: 1,
    backgroundColor: Colors.COMMON.white,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.COIN.border,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.COIN.primary,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
    color: Colors.COIN.textSecondary,
  },
  actionsContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  actionButton: {
    flex: 1,
    backgroundColor: Colors.COIN.primary,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  actionButtonText: {
    color: Colors.COIN.secondary,
    fontSize: 16,
    fontWeight: '600',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.COIN.text,
    marginBottom: 8,
  },
  sectionDescription: {
    fontSize: 14,
    color: Colors.COIN.textSecondary,
    marginBottom: 16,
    lineHeight: 20,
  },
  earnTipCard: {
    backgroundColor: Colors.COMMON.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.COIN.border,
  },
  earnTipIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  earnTipContent: {
    flex: 1,
  },
  earnTipTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.COIN.text,
    marginBottom: 2,
  },
  earnTipDescription: {
    fontSize: 14,
    color: Colors.COIN.textSecondary,
  },
  transactionCard: {
    backgroundColor: Colors.COMMON.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.COIN.border,
  },
  transactionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.COIN.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  transactionIconText: {
    fontSize: 20,
  },
  transactionInfo: {
    flex: 1,
  },
  transactionDescription: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.COIN.text,
    marginBottom: 2,
  },
  transactionSource: {
    fontSize: 12,
    color: Colors.COIN.textSecondary,
    marginBottom: 2,
  },
  transactionDate: {
    fontSize: 12,
    color: Colors.COIN.textSecondary,
  },
  transactionAmount: {
    alignItems: 'flex-end',
  },
  transactionAmountText: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  earnAmount: {
    color: Colors.COMMON.success,
  },
  spendAmount: {
    color: Colors.COMMON.error,
  },
  transactionCurrency: {
    fontSize: 10,
    color: Colors.COIN.textSecondary,
  },
  leaderboardCard: {
    backgroundColor: Colors.COMMON.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.COIN.border,
  },
  currentUserCard: {
    borderColor: Colors.COIN.primary,
    borderWidth: 2,
  },
  leaderboardRank: {
    width: 40,
    alignItems: 'center',
    marginRight: 12,
  },
  leaderboardRankText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.COIN.textSecondary,
  },
  topRankText: {
    color: Colors.COIN.primary,
  },
  leaderboardInfo: {
    flex: 1,
  },
  leaderboardName: {
    fontSize: 16,
    fontWeight: '500',
    color: Colors.COIN.text,
  },
  currentUserName: {
    color: Colors.COIN.primary,
    fontWeight: 'bold',
  },
  leaderboardCoins: {
    alignItems: 'flex-end',
    marginRight: 8,
  },
  leaderboardCoinsText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.COIN.primary,
  },
  leaderboardCoinsCurrency: {
    fontSize: 10,
    color: Colors.COIN.textSecondary,
  },
  medalIcon: {
    fontSize: 24,
  },
  leaderboardNote: {
    backgroundColor: Colors.COIN.background,
    borderRadius: 12,
    padding: 16,
    marginTop: 16,
    borderLeftWidth: 4,
    borderLeftColor: Colors.COIN.primary,
  },
  leaderboardNoteText: {
    fontSize: 14,
    color: Colors.COIN.text,
    lineHeight: 20,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: Colors.COMMON.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 24,
    maxHeight: '80%',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.COIN.text,
    marginBottom: 20,
    textAlign: 'center',
  },
  spendOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.COIN.border,
  },
  spendOptionIcon: {
    fontSize: 24,
    marginRight: 16,
  },
  spendOptionInfo: {
    flex: 1,
  },
  spendOptionTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: Colors.COIN.text,
    marginBottom: 2,
  },
  spendOptionPrice: {
    fontSize: 14,
    color: Colors.COIN.primary,
    fontWeight: '600',
  },
  modalCloseButton: {
    backgroundColor: Colors.COIN.primary,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 20,
  },
  modalCloseButtonText: {
    color: Colors.COIN.secondary,
    fontSize: 16,
    fontWeight: '600',
  },
});

export default WalletScreen;