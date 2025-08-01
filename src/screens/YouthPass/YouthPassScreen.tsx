import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/store';
import { setProfile, setRoadmap } from '@/store/slices/youthPassSlice';
import { Colors } from '@/constants/colors';
import { YouthPassProfile, CareerRoadmap, RoadmapStep } from '@/types';

const YouthPassScreen = () => {
  const dispatch = useDispatch();
  const { profile, roadmap } = useSelector((state: RootState) => state.youthPass);
  const { currentUser } = useSelector((state: RootState) => state.user);
  const [activeTab, setActiveTab] = useState<'profile' | 'roadmap' | 'privileges'>('profile');

  useEffect(() => {
    // Загружаем профиль пользователя
    loadUserProfile();
    loadCareerRoadmap();
  }, []);

  const loadUserProfile = () => {
    // Симуляция загрузки профиля
    const mockProfile: YouthPassProfile = {
      userId: currentUser?.id || '1',
      digitalId: {
        qrCode: 'QR_CODE_DATA',
        certificates: [
          {
            id: '1',
            title: 'Основы финансовой грамотности',
            issuer: 'Альфа-Банк',
            issueDate: new Date('2024-01-15'),
            imageUrl: 'certificate1.jpg',
          },
          {
            id: '2',
            title: 'Дизайн-мышление',
            issuer: 'Alfa Future',
            issueDate: new Date('2024-02-20'),
            imageUrl: 'certificate2.jpg',
          },
        ],
        studentId: 'STU123456',
      },
      portfolio: {
        projects: [
          {
            id: '1',
            title: 'Мобильное приложение для бюджета',
            description: 'Разработка приложения для управления личными финансами',
            category: 'IT',
            completionDate: new Date('2024-03-01'),
            files: [
              {
                id: '1',
                name: 'Презентация проекта.pdf',
                type: 'presentation',
                url: 'presentation1.pdf',
                size: 2048000,
              },
            ],
            aiRecommendation: 'Отличный проект! Рекомендую добавить функцию аналитики трат.',
          },
        ],
        achievements: [
          {
            id: '1',
            title: 'Первый проект',
            description: 'Завершил свой первый проект в портфолио',
            category: 'Достижения',
            earnedDate: new Date('2024-03-01'),
            badgeUrl: 'badge1.png',
          },
        ],
        skills: [
          {
            id: '1',
            name: 'JavaScript',
            level: 7,
            category: 'Программирование',
          },
          {
            id: '2',
            name: 'Финансовая грамотность',
            level: 8,
            category: 'Финансы',
          },
        ],
      },
      roadmap: {
        id: '1',
        userId: currentUser?.id || '1',
        steps: [],
        currentStep: 0,
        completionPercentage: 0,
      },
      privileges: [
        {
          id: '1',
          title: 'Скидка 20% на курсы',
          description: 'Скидка на все образовательные курсы платформы',
          type: 'discount',
          value: '20%',
          validUntil: new Date('2024-12-31'),
          partnerName: 'EduPlatform',
          partnerLogo: 'edu_logo.png',
          isActive: true,
        },
      ],
    };
    
    dispatch(setProfile(mockProfile));
  };

  const loadCareerRoadmap = () => {
    // Симуляция загрузки карьерной карты
    const mockRoadmap: CareerRoadmap = {
      id: '1',
      userId: currentUser?.id || '1',
      currentStep: 1,
      completionPercentage: 25,
      steps: [
        {
          id: '1',
          title: 'Изучение основ программирования',
          description: 'Освоить базовые концепции программирования',
          type: 'course',
          status: 'completed',
          estimatedDuration: 30,
          requirements: ['Базовые знания математики'],
          resources: [
            {
              id: '1',
              title: 'JavaScript для начинающих',
              type: 'course',
              url: 'https://course.example.com',
              description: 'Базовый курс по JavaScript',
            },
          ],
        },
        {
          id: '2',
          title: 'Создание первого проекта',
          description: 'Разработать простое веб-приложение',
          type: 'practice',
          status: 'in_progress',
          estimatedDuration: 14,
          requirements: ['Знание JavaScript', 'HTML/CSS'],
          resources: [],
        },
        {
          id: '3',
          title: 'Стажировка в IT-компании',
          description: 'Получить практический опыт работы',
          type: 'job',
          status: 'planned',
          estimatedDuration: 90,
          requirements: ['Портфолио проектов', 'Знание фреймворков'],
          resources: [],
        },
      ],
    };
    
    dispatch(setRoadmap(mockRoadmap));
  };

  const getStepStatusColor = (status: RoadmapStep['status']) => {
    switch (status) {
      case 'completed':
        return Colors.COMMON.success;
      case 'in_progress':
        return Colors.YOUTH_PASS.primary;
      case 'planned':
        return Colors.COMMON.gray;
      default:
        return Colors.COMMON.gray;
    }
  };

  const renderProfileTab = () => (
    <ScrollView style={styles.tabContent}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Цифровой ID</Text>
        <View style={styles.qrContainer}>
          <View style={styles.qrPlaceholder}>
            <Text style={styles.qrText}>QR-код</Text>
          </View>
          <Text style={styles.qrDescription}>
            Покажи этот код партнерам для получения скидок
          </Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Сертификаты</Text>
        {profile?.digitalId.certificates.map((cert) => (
          <View key={cert.id} style={styles.certificateCard}>
            <View style={styles.certificateInfo}>
              <Text style={styles.certificateTitle}>{cert.title}</Text>
              <Text style={styles.certificateIssuer}>{cert.issuer}</Text>
              <Text style={styles.certificateDate}>
                {cert.issueDate.toLocaleDateString('ru-RU')}
              </Text>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Портфолио проектов</Text>
        {profile?.portfolio.projects.map((project) => (
          <View key={project.id} style={styles.projectCard}>
            <Text style={styles.projectTitle}>{project.title}</Text>
            <Text style={styles.projectDescription}>{project.description}</Text>
            <Text style={styles.projectCategory}>{project.category}</Text>
            {project.aiRecommendation && (
              <View style={styles.aiRecommendation}>
                <Text style={styles.aiRecommendationTitle}>💡 Рекомендация AI:</Text>
                <Text style={styles.aiRecommendationText}>{project.aiRecommendation}</Text>
              </View>
            )}
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Навыки</Text>
        {profile?.portfolio.skills.map((skill) => (
          <View key={skill.id} style={styles.skillCard}>
            <View style={styles.skillInfo}>
              <Text style={styles.skillName}>{skill.name}</Text>
              <Text style={styles.skillCategory}>{skill.category}</Text>
            </View>
            <View style={styles.skillLevel}>
              <View style={styles.skillBar}>
                <View style={[styles.skillFill, { width: `${skill.level * 10}%` }]} />
              </View>
              <Text style={styles.skillLevelText}>{skill.level}/10</Text>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );

  const renderRoadmapTab = () => (
    <ScrollView style={styles.tabContent}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Карьерная карта</Text>
        <View style={styles.progressOverview}>
          <Text style={styles.progressTitle}>Общий прогресс</Text>
          <View style={styles.progressBarContainer}>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${roadmap?.completionPercentage || 0}%` }]} />
            </View>
            <Text style={styles.progressPercentage}>{roadmap?.completionPercentage || 0}%</Text>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Этапы развития</Text>
        {roadmap?.steps.map((step, index) => (
          <View key={step.id} style={styles.roadmapStep}>
            <View style={styles.stepHeader}>
              <View style={[styles.stepIndicator, { backgroundColor: getStepStatusColor(step.status) }]}>
                <Text style={styles.stepNumber}>{index + 1}</Text>
              </View>
              <View style={styles.stepInfo}>
                <Text style={styles.stepTitle}>{step.title}</Text>
                <Text style={styles.stepType}>
                  {step.type === 'course' ? '📚 Курс' :
                   step.type === 'practice' ? '💻 Практика' :
                   step.type === 'job' ? '💼 Работа' : '🎯 Цель'}
                </Text>
              </View>
              <Text style={styles.stepDuration}>{step.estimatedDuration} дней</Text>
            </View>
            <Text style={styles.stepDescription}>{step.description}</Text>
            {step.requirements.length > 0 && (
              <View style={styles.requirements}>
                <Text style={styles.requirementsTitle}>Требования:</Text>
                {step.requirements.map((req, reqIndex) => (
                  <Text key={reqIndex} style={styles.requirement}>• {req}</Text>
                ))}
              </View>
            )}
            {step.status === 'in_progress' && (
              <TouchableOpacity style={styles.continueButton}>
                <Text style={styles.continueButtonText}>Продолжить</Text>
              </TouchableOpacity>
            )}
          </View>
        ))}
      </View>
    </ScrollView>
  );

  const renderPrivilegesTab = () => (
    <ScrollView style={styles.tabContent}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Привилегии и скидки</Text>
        {profile?.privileges.map((privilege) => (
          <View key={privilege.id} style={styles.privilegeCard}>
            <View style={styles.privilegeHeader}>
              <Text style={styles.privilegeTitle}>{privilege.title}</Text>
              <View style={[styles.privilegeBadge, { backgroundColor: privilege.isActive ? Colors.COMMON.success : Colors.COMMON.gray }]}>
                <Text style={styles.privilegeBadgeText}>
                  {privilege.isActive ? 'Активна' : 'Неактивна'}
                </Text>
              </View>
            </View>
            <Text style={styles.privilegeDescription}>{privilege.description}</Text>
            <View style={styles.privilegeFooter}>
              <Text style={styles.privilegePartner}>{privilege.partnerName}</Text>
              <Text style={styles.privilegeValue}>{privilege.value}</Text>
            </View>
            <Text style={styles.privilegeExpiry}>
              Действует до: {privilege.validUntil.toLocaleDateString('ru-RU')}
            </Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Youth Pass</Text>
        <Text style={styles.headerSubtitle}>Твой цифровой кабинет</Text>
      </View>

      <View style={styles.tabBar}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'profile' && styles.activeTab]}
          onPress={() => setActiveTab('profile')}
        >
          <Text style={[styles.tabText, activeTab === 'profile' && styles.activeTabText]}>
            Профиль
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'roadmap' && styles.activeTab]}
          onPress={() => setActiveTab('roadmap')}
        >
          <Text style={[styles.tabText, activeTab === 'roadmap' && styles.activeTabText]}>
            Карьера
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'privileges' && styles.activeTab]}
          onPress={() => setActiveTab('privileges')}
        >
          <Text style={[styles.tabText, activeTab === 'privileges' && styles.activeTabText]}>
            Привилегии
          </Text>
        </TouchableOpacity>
      </View>

      {activeTab === 'profile' && renderProfileTab()}
      {activeTab === 'roadmap' && renderRoadmapTab()}
      {activeTab === 'privileges' && renderPrivilegesTab()}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.YOUTH_PASS.background,
  },
  header: {
    backgroundColor: Colors.YOUTH_PASS.primary,
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.YOUTH_PASS.secondary,
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: Colors.YOUTH_PASS.secondary,
    opacity: 0.8,
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: Colors.COMMON.white,
    borderBottomWidth: 1,
    borderBottomColor: Colors.YOUTH_PASS.border,
  },
  tab: {
    flex: 1,
    paddingVertical: 16,
    alignItems: 'center',
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: Colors.YOUTH_PASS.primary,
  },
  tabText: {
    fontSize: 16,
    color: Colors.YOUTH_PASS.textSecondary,
  },
  activeTabText: {
    color: Colors.YOUTH_PASS.primary,
    fontWeight: '600',
  },
  tabContent: {
    flex: 1,
    paddingHorizontal: 16,
  },
  section: {
    marginVertical: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.YOUTH_PASS.text,
    marginBottom: 12,
  },
  qrContainer: {
    alignItems: 'center',
    backgroundColor: Colors.COMMON.white,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: Colors.YOUTH_PASS.border,
  },
  qrPlaceholder: {
    width: 120,
    height: 120,
    backgroundColor: Colors.YOUTH_PASS.border,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  qrText: {
    color: Colors.YOUTH_PASS.textSecondary,
    fontSize: 16,
  },
  qrDescription: {
    textAlign: 'center',
    color: Colors.YOUTH_PASS.textSecondary,
    fontSize: 14,
  },
  certificateCard: {
    backgroundColor: Colors.COMMON.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: Colors.YOUTH_PASS.border,
  },
  certificateInfo: {
    flex: 1,
  },
  certificateTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.YOUTH_PASS.text,
    marginBottom: 4,
  },
  certificateIssuer: {
    fontSize: 14,
    color: Colors.YOUTH_PASS.textSecondary,
    marginBottom: 2,
  },
  certificateDate: {
    fontSize: 12,
    color: Colors.YOUTH_PASS.textSecondary,
  },
  projectCard: {
    backgroundColor: Colors.COMMON.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.YOUTH_PASS.border,
  },
  projectTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.YOUTH_PASS.text,
    marginBottom: 8,
  },
  projectDescription: {
    fontSize: 14,
    color: Colors.YOUTH_PASS.textSecondary,
    marginBottom: 8,
    lineHeight: 20,
  },
  projectCategory: {
    fontSize: 12,
    color: Colors.YOUTH_PASS.primary,
    fontWeight: '500',
    marginBottom: 8,
  },
  aiRecommendation: {
    backgroundColor: Colors.YOUTH_PASS.background,
    borderRadius: 8,
    padding: 12,
    borderLeftWidth: 3,
    borderLeftColor: Colors.YOUTH_PASS.accent,
  },
  aiRecommendationTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.YOUTH_PASS.text,
    marginBottom: 4,
  },
  aiRecommendationText: {
    fontSize: 14,
    color: Colors.YOUTH_PASS.textSecondary,
    lineHeight: 18,
  },
  skillCard: {
    backgroundColor: Colors.COMMON.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: Colors.YOUTH_PASS.border,
    flexDirection: 'row',
    alignItems: 'center',
  },
  skillInfo: {
    flex: 1,
  },
  skillName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.YOUTH_PASS.text,
    marginBottom: 2,
  },
  skillCategory: {
    fontSize: 12,
    color: Colors.YOUTH_PASS.textSecondary,
  },
  skillLevel: {
    alignItems: 'center',
    minWidth: 80,
  },
  skillBar: {
    width: 60,
    height: 6,
    backgroundColor: Colors.YOUTH_PASS.border,
    borderRadius: 3,
    marginBottom: 4,
  },
  skillFill: {
    height: '100%',
    backgroundColor: Colors.YOUTH_PASS.primary,
    borderRadius: 3,
  },
  skillLevelText: {
    fontSize: 12,
    color: Colors.YOUTH_PASS.textSecondary,
  },
  progressOverview: {
    backgroundColor: Colors.COMMON.white,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.YOUTH_PASS.border,
  },
  progressTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.YOUTH_PASS.text,
    marginBottom: 12,
  },
  progressBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  progressBar: {
    flex: 1,
    height: 8,
    backgroundColor: Colors.YOUTH_PASS.border,
    borderRadius: 4,
    marginRight: 12,
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.YOUTH_PASS.primary,
    borderRadius: 4,
  },
  progressPercentage: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.YOUTH_PASS.primary,
    minWidth: 40,
  },
  roadmapStep: {
    backgroundColor: Colors.COMMON.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.YOUTH_PASS.border,
  },
  stepHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  stepIndicator: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  stepNumber: {
    color: Colors.COMMON.white,
    fontSize: 14,
    fontWeight: 'bold',
  },
  stepInfo: {
    flex: 1,
  },
  stepTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.YOUTH_PASS.text,
    marginBottom: 2,
  },
  stepType: {
    fontSize: 12,
    color: Colors.YOUTH_PASS.textSecondary,
  },
  stepDuration: {
    fontSize: 12,
    color: Colors.YOUTH_PASS.textSecondary,
  },
  stepDescription: {
    fontSize: 14,
    color: Colors.YOUTH_PASS.textSecondary,
    marginBottom: 8,
    lineHeight: 20,
  },
  requirements: {
    marginBottom: 12,
  },
  requirementsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.YOUTH_PASS.text,
    marginBottom: 4,
  },
  requirement: {
    fontSize: 12,
    color: Colors.YOUTH_PASS.textSecondary,
    marginLeft: 8,
  },
  continueButton: {
    backgroundColor: Colors.YOUTH_PASS.primary,
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 16,
    alignSelf: 'flex-start',
  },
  continueButtonText: {
    color: Colors.COMMON.white,
    fontSize: 14,
    fontWeight: '600',
  },
  privilegeCard: {
    backgroundColor: Colors.COMMON.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.YOUTH_PASS.border,
  },
  privilegeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  privilegeTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.YOUTH_PASS.text,
    flex: 1,
    marginRight: 8,
  },
  privilegeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  privilegeBadgeText: {
    color: Colors.COMMON.white,
    fontSize: 12,
    fontWeight: '500',
  },
  privilegeDescription: {
    fontSize: 14,
    color: Colors.YOUTH_PASS.textSecondary,
    marginBottom: 12,
    lineHeight: 20,
  },
  privilegeFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  privilegePartner: {
    fontSize: 14,
    color: Colors.YOUTH_PASS.text,
    fontWeight: '500',
  },
  privilegeValue: {
    fontSize: 18,
    color: Colors.YOUTH_PASS.primary,
    fontWeight: 'bold',
  },
  privilegeExpiry: {
    fontSize: 12,
    color: Colors.YOUTH_PASS.textSecondary,
  },
});

export default YouthPassScreen;