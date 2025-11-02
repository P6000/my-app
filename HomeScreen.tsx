import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, SafeAreaView, StatusBar } from 'react-native';

const HomeScreen = ({ navigation }: any) => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#006400" barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.logoContainer}>
            <Text style={styles.logoMain}>EMPOWERING</Text>
            <Text style={styles.logoSub}>THE NATION</Text>
          </View>
        </View>

        {/* Hero Section */}
        <View style={styles.heroSection}>
          <Text style={styles.heroTitle}>EMPOWERING THE NATION</Text>
          <Text style={styles.heroSubtitle}>
            Skills training for domestic workers and gardeners in Johannesburg
          </Text>
          <TouchableOpacity 
            style={styles.heroButton}
            onPress={() => navigation.navigate('Course')}
          >
            <Text style={styles.heroButtonText}>VIEW COURSES</Text>
          </TouchableOpacity>
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => navigation.navigate('Course')}
          >
            <Text style={styles.actionButtonText}>Browse Courses</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => navigation.navigate('FeeCalculator')}
          >
            <Text style={styles.actionButtonText}>Calculate Fees</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => navigation.navigate('Contact')}
          >
            <Text style={styles.actionButtonText}>Contact Us</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa' },
  scrollContainer: { flexGrow: 1 },
  header: { backgroundColor: '#006400', paddingVertical: 16, paddingHorizontal: 20 },
  logoContainer: { alignItems: 'center' },
  logoMain: { fontSize: 20, fontWeight: 'bold', color: 'white', letterSpacing: 1 },
  logoSub: { fontSize: 16, color: '#ffcc00', fontWeight: '600' },
  heroSection: { backgroundColor: '#006400', padding: 30, alignItems: 'center' },
  heroTitle: { fontSize: 28, fontWeight: 'bold', color: 'white', textAlign: 'center', marginBottom: 8 },
  heroSubtitle: { fontSize: 16, color: 'white', textAlign: 'center', lineHeight: 22, marginBottom: 24 },
  heroButton: { backgroundColor: '#ffcc00', paddingVertical: 14, paddingHorizontal: 32, borderRadius: 8 },
  heroButtonText: { color: '#004d00', fontSize: 16, fontWeight: 'bold' },
  quickActions: { padding: 20, gap: 12 },
  actionButton: { backgroundColor: '#006400', padding: 16, borderRadius: 8 },
  actionButtonText: { color: 'white', fontSize: 16, fontWeight: 'bold', textAlign: 'center' },
});

export default HomeScreen;