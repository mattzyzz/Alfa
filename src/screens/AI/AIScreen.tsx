import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/store';
import { addMessage, setIsTyping } from '@/store/slices/aiSlice';
import { Colors } from '@/constants/colors';
import { AIMessage } from '@/types';

const AIScreen = () => {
  const dispatch = useDispatch();
  const { messages, isTyping } = useSelector((state: RootState) => state.ai);
  const [inputText, setInputText] = useState('');

  useEffect(() => {
    // Приветственное сообщение при первом запуске
    if (messages.length === 0) {
      const welcomeMessage: AIMessage = {
        id: '1',
        text: 'Привет! Я Alfa AI — твой персональный проводник по саморазвитию и карьере. Готов помочь тебе достичь целей! 🚀',
        isUser: false,
        timestamp: new Date(),
        quickReplies: ['Создать цель', 'Пройти тест', 'Посмотреть прогресс'],
      };
      dispatch(addMessage(welcomeMessage));
    }
  }, [messages.length, dispatch]);

  const sendMessage = () => {
    if (inputText.trim()) {
      const userMessage: AIMessage = {
        id: Date.now().toString(),
        text: inputText.trim(),
        isUser: true,
        timestamp: new Date(),
      };
      
      dispatch(addMessage(userMessage));
      setInputText('');
      
      // Симуляция ответа AI
      dispatch(setIsTyping(true));
      setTimeout(() => {
        const aiResponse: AIMessage = {
          id: (Date.now() + 1).toString(),
          text: 'Отличный вопрос! Давай разберем это пошагово...',
          isUser: false,
          timestamp: new Date(),
          quickReplies: ['Подробнее', 'Другой вопрос', 'Создать план'],
        };
        dispatch(addMessage(aiResponse));
        dispatch(setIsTyping(false));
      }, 2000);
    }
  };

  const handleQuickReply = (reply: string) => {
    setInputText(reply);
    sendMessage();
  };

  const renderMessage = (message: AIMessage) => (
    <View
      key={message.id}
      style={[
        styles.messageContainer,
        message.isUser ? styles.userMessage : styles.aiMessage,
      ]}
    >
      <Text style={[
        styles.messageText,
        message.isUser ? styles.userMessageText : styles.aiMessageText,
      ]}>
        {message.text}
      </Text>
      <Text style={styles.messageTime}>
        {message.timestamp.toLocaleTimeString('ru-RU', {
          hour: '2-digit',
          minute: '2-digit',
        })}
      </Text>
      {message.quickReplies && (
        <View style={styles.quickRepliesContainer}>
          {message.quickReplies.map((reply, index) => (
            <TouchableOpacity
              key={index}
              style={styles.quickReplyButton}
              onPress={() => handleQuickReply(reply)}
            >
              <Text style={styles.quickReplyText}>{reply}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Alfa AI</Text>
        <Text style={styles.headerSubtitle}>Твой персональный проводник</Text>
      </View>

      <ScrollView style={styles.messagesContainer} showsVerticalScrollIndicator={false}>
        {messages.map(renderMessage)}
        {isTyping && (
          <View style={[styles.messageContainer, styles.aiMessage]}>
            <Text style={styles.typingText}>AI печатает...</Text>
          </View>
        )}
      </ScrollView>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.textInput}
          value={inputText}
          onChangeText={setInputText}
          placeholder="Напиши свой вопрос..."
          placeholderTextColor={Colors.AI.textSecondary}
          multiline
          maxLength={500}
        />
        <TouchableOpacity
          style={[styles.sendButton, !inputText.trim() && styles.sendButtonDisabled]}
          onPress={sendMessage}
          disabled={!inputText.trim()}
        >
          <Text style={styles.sendButtonText}>→</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.AI.background,
  },
  header: {
    backgroundColor: Colors.AI.primary,
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.AI.secondary,
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: Colors.AI.secondary,
    opacity: 0.8,
  },
  messagesContainer: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  messageContainer: {
    marginBottom: 16,
    maxWidth: '80%',
  },
  userMessage: {
    alignSelf: 'flex-end',
    backgroundColor: Colors.AI.primary,
    borderRadius: 18,
    borderBottomRightRadius: 4,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  aiMessage: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.AI.secondary,
    borderRadius: 18,
    borderBottomLeftRadius: 4,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: Colors.AI.border,
  },
  messageText: {
    fontSize: 16,
    lineHeight: 22,
  },
  userMessageText: {
    color: Colors.AI.secondary,
  },
  aiMessageText: {
    color: Colors.AI.text,
  },
  messageTime: {
    fontSize: 12,
    color: Colors.AI.textSecondary,
    marginTop: 4,
    alignSelf: 'flex-end',
  },
  quickRepliesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 8,
    gap: 8,
  },
  quickReplyButton: {
    backgroundColor: Colors.AI.accent,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  quickReplyText: {
    color: Colors.AI.secondary,
    fontSize: 12,
    fontWeight: '500',
  },
  typingText: {
    color: Colors.AI.textSecondary,
    fontStyle: 'italic',
  },
  inputContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: Colors.AI.secondary,
    borderTopWidth: 1,
    borderTopColor: Colors.AI.border,
    alignItems: 'flex-end',
  },
  textInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: Colors.AI.border,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: Colors.AI.text,
    backgroundColor: Colors.AI.background,
    maxHeight: 100,
  },
  sendButton: {
    backgroundColor: Colors.AI.primary,
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  sendButtonDisabled: {
    backgroundColor: Colors.AI.textSecondary,
  },
  sendButtonText: {
    color: Colors.AI.secondary,
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default AIScreen;