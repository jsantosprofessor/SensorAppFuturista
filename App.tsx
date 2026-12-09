import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, StatusBar, ScrollView, Platform } from 'react-native';
import { Accelerometer, Gyroscope, LightSensor } from 'expo-sensors';
import { Ionicons } from '@expo/vector-icons';
import { ThemeProvider, useTheme } from './src/context/ThemeContext';

function MainScreen() {
  const { theme, toggleTheme, colors } = useTheme();

  // Estados dos sensores
  const [accelerometerData, setAccelerometerData] = useState({ x: 0, y: 0, z: 0 });
  const [gyroscopeData, setGyroscopeData] = useState({ x: 0, y: 0, z: 0 });
  const [luxValue, setLuxValue] = useState(0);

  useEffect(() => {
    if (Platform.OS === 'web') return;

    // Configurando as taxas de atualização
    Accelerometer.setUpdateInterval(100);
    Gyroscope.setUpdateInterval(100);
    LightSensor.setUpdateInterval(200);

    // Registrando os listeners e atualizando o estado visual e o console do PC
    const subAccel = Accelerometer.addListener((data) => {
      setAccelerometerData(data);
      console.log(`[ACELERÔMETRO] X: ${data.x.toFixed(2)} | Y: ${data.y.toFixed(2)} | Z: ${data.z.toFixed(2)}`);
    });

    const subGyro = Gyroscope.addListener((data) => {
      setGyroscopeData(data);
      console.log(`[GIROSCÓPIO] X: ${data.x.toFixed(2)} | Y: ${data.y.toFixed(2)} | Z: ${data.z.toFixed(2)}`);
    });

    const subLight = LightSensor.addListener((data) => {
      setLuxValue(data.illuminance);
      console.log(`[SENSOR DE LUZ] Luminosidade: ${data.illuminance.toFixed(1)} lx`);
    });

    return () => {
      subAccel && subAccel.remove();
      subGyro && subGyro.remove();
      subLight && subLight.remove();
    };
  }, []);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={theme === 'dark' ? 'light-content' : 'dark-content'} backgroundColor={colors.background} />
      
      {/* Cabeçalho Futurista */}
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <View>
          <Text style={[styles.headerSubtitle, { color: colors.accent }]}>TECNOLOGIA ETEC</Text>
          <Text style={[styles.headerTitle, { color: colors.textPrimary }]}>SensorMatrix</Text>
        </View>
        <TouchableOpacity style={[styles.themeButton, { borderColor: colors.border, backgroundColor: colors.cardBackground }]} onPress={toggleTheme}>
          <Ionicons name={theme === 'dark' ? 'sunny' : 'moon'} size={20} color={colors.accent} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        {Platform.OS === 'web' && (
          <View style={[styles.webWarning, { backgroundColor: colors.cardBackground, borderColor: colors.accent }]}>
            <Ionicons name="information-circle-outline" size={20} color={colors.accent} />
            <Text style={[styles.webWarningText, { color: colors.textPrimary }]}>
              Modo Web Ativo: Para testar a captação de hardware, utilize o app Expo Go no celular.
            </Text>
          </View>
        )}

        {/* Card Sensor de Luz */}
        <View style={[styles.card, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}>
          <View style={styles.cardHeader}>
            <Ionicons name="sunny-outline" size={24} color={colors.accent} />
            <Text style={[styles.cardTitle, { color: colors.textPrimary }]}>Sensor de Luz Ambiental</Text>
          </View>
          <Text style={[styles.metricValue, { color: colors.accent }]}>
            {Platform.OS === 'web' ? '---' : luxValue.toFixed(1)} <Text style={styles.unit}>lx</Text>
          </Text>
          <View style={[styles.progressBarBg, { backgroundColor: colors.border }]}>
            <View style={[styles.progressBarFill, { width: Platform.OS === 'web' ? '0%' : `${Math.min((luxValue / 1000) * 100, 100)}%`, backgroundColor: colors.accent }]} />
          </View>
        </View>

        {/* Card Acelerômetro */}
        <View style={[styles.card, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}>
          <View style={styles.cardHeader}>
            <Ionicons name="speedometer-outline" size={24} color={colors.accent} />
            <Text style={[styles.cardTitle, { color: colors.textPrimary }]}>Acelerômetro (Eixos 3D)</Text>
          </View>
          <View style={styles.axisRow}>
            <AxisBadge label="X" value={accelerometerData.x} colors={colors} />
            <AxisBadge label="Y" value={accelerometerData.y} colors={colors} />
            <AxisBadge label="Z" value={accelerometerData.z} colors={colors} />
          </View>
        </View>

        {/* Card Giroscópio */}
        <View style={[styles.card, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}>
          <View style={styles.cardHeader}>
            <Ionicons name="compass-outline" size={24} color={colors.accent} />
            <Text style={[styles.cardTitle, { color: colors.textPrimary }]}>Giroscópio (Rotação)</Text>
          </View>
          <View style={styles.axisRow}>
            <AxisBadge label="X" value={gyroscopeData.x} colors={colors} unit="rad/s" />
            <AxisBadge label="Y" value={gyroscopeData.y} colors={colors} unit="rad/s" />
            <AxisBadge label="Z" value={gyroscopeData.z} colors={colors} unit="rad/s" />
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

function AxisBadge({ label, value, colors, unit = 'm/s²' }: { label: string, value: number, colors: any, unit?: string }) {
  return (
    <View style={[styles.axisBox, { backgroundColor: colors.background, borderColor: colors.border }]}>
      <Text style={[styles.axisLabel, { color: colors.accent }]}>{label}</Text>
      <Text style={[styles.axisVal, { color: colors.textPrimary }]}>{value.toFixed(2)}</Text>
      <Text style={[styles.axisUnit, { color: colors.textSecondary }]}>{unit}</Text>
    </View>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <MainScreen />
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 15, borderBottomWidth: 1 },
  headerSubtitle: { fontSize: 10, fontWeight: '700', letterSpacing: 2 },
  headerTitle: { fontSize: 20, fontWeight: '800' },
  themeButton: { width: 40, height: 40, borderRadius: 12, borderWidth: 1, justifyContent: 'center', alignItems: 'center' },
  scrollContent: { padding: 20 },
  webWarning: { flexDirection: 'row', alignItems: 'center', padding: 12, borderRadius: 12, borderWidth: 1, marginBottom: 20 },
  webWarningText: { fontSize: 12, marginLeft: 10, flex: 1, lineHeight: 16 },
  card: { borderRadius: 16, borderWidth: 1, padding: 20, marginBottom: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 10, elevation: 4 },
  cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
  cardTitle: { fontSize: 15, fontWeight: '700', marginLeft: 10 },
  metricValue: { fontSize: 32, fontWeight: '800', marginBottom: 10 },
  unit: { fontSize: 16, fontWeight: '400' },
  progressBarBg: { height: 8, borderRadius: 4, overflow: 'hidden' },
  progressBarFill: { height: '100%', borderRadius: 4 },
  axisRow: { flexDirection: 'row', justifyContent: 'space-between' },
  axisBox: { flex: 1, marginHorizontal: 4, padding: 12, borderRadius: 12, borderWidth: 1, alignItems: 'center' },
  axisLabel: { fontSize: 12, fontWeight: '800', marginBottom: 4 },
  axisVal: { fontSize: 13, fontWeight: '700', marginBottom: 2 },
  axisUnit: { fontSize: 9 },
});