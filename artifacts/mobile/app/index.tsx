import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import * as IntentLauncher from 'expo-intent-launcher';
import { useState } from 'react';
import {
  ActivityIndicator,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';

type ActionState = 'idle' | 'hotspot' | 'auto';

export default function HomeScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [busy, setBusy] = useState<ActionState>('idle');
  const [message, setMessage] = useState('');

  const openHotspotSettings = async () => {
    if (Platform.OS !== 'android') {
      setMessage('Hotspot controls are available on Android phones.');
      return;
    }

    setBusy('hotspot');
    setMessage('');
    await Haptics.selectionAsync();
    try {
      await IntentLauncher.startActivityAsync(
        IntentLauncher.ActivityAction.TETHER_SETTINGS,
      );
    } catch {
      try {
        await IntentLauncher.startActivityAsync(
          IntentLauncher.ActivityAction.SETTINGS,
        );
        setMessage(
          'Your phone opened Settings. Find Network & internet, then Hotspot & tethering.',
        );
      } catch {
        setMessage(
          'This phone did not expose hotspot settings to apps. Open Settings > Network & internet > Hotspot & tethering.',
        );
      }
    } finally {
      setBusy('idle');
    }
  };

  const openAndroidAuto = async () => {
    if (Platform.OS !== 'android') {
      setMessage('Android Auto controls are available on Android phones.');
      return;
    }

    setBusy('auto');
    setMessage('');
    await Haptics.selectionAsync();
    try {
      IntentLauncher.openApplication('com.google.android.projection.gearhead');
      setMessage(
        'In Android Auto, open ⋮ > Developer settings > Start head unit server. Use that setting there to turn it on or off.',
      );
    } catch {
      setMessage(
        'Android Auto could not be opened. Check that it is installed, then open it and go to ⋮ > Developer settings > Start head unit server.',
      );
    } finally {
      setBusy('idle');
    }
  };

  return (
    <ScrollView
      style={[styles.screen, { backgroundColor: colors.background }]}
      contentContainerStyle={[
        styles.content,
        { paddingTop: Math.max(insets.top, 20) + 18, paddingBottom: Math.max(insets.bottom, 24) + 20 },
      ]}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <View
          style={[
            styles.brandMark,
            { backgroundColor: colors.primary },
          ]}
        >
          <Feather name="radio" size={20} color={colors.primaryForeground} />
        </View>
        <View style={styles.brandCopy}>
          <Text style={[styles.eyebrow, { color: colors.mutedForeground }]}>
            ANDROID SHORTCUTS
          </Text>
          <Text style={[styles.brandName, { color: colors.foreground }]}>
            Quick Toggles
          </Text>
        </View>
        <View
          style={[
            styles.deviceBadge,
            { backgroundColor: colors.card, borderColor: colors.border },
          ]}
        >
          <View style={[styles.liveDot, { backgroundColor: colors.primary }]} />
          <Text style={[styles.deviceBadgeText, { color: colors.mutedForeground }]}>
            SYSTEM
          </Text>
        </View>
      </View>

      <View style={styles.intro}>
        <Text style={[styles.headline, { color: colors.foreground }]}>
          Your device,{'\n'}your controls.
        </Text>
        <Text style={[styles.subheadline, { color: colors.mutedForeground }]}>
          Open the right Android screen fast. Your phone keeps control of the final switch.
        </Text>
      </View>

      <View style={styles.sectionHeading}>
        <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>
          QUICK ACCESS
        </Text>
        <View style={[styles.sectionLine, { backgroundColor: colors.border }]} />
      </View>

      <View
        style={[
          styles.actionCard,
          { backgroundColor: colors.card, borderColor: colors.border },
        ]}
      >
        <View style={styles.cardTopline}>
          <View
            style={[
              styles.iconTile,
              { backgroundColor: colors.primary + '22' },
            ]}
          >
            <MaterialCommunityIcons
              name="wifi"
              size={24}
              color={colors.primary}
            />
          </View>
          <View style={styles.cardMeta}>
            <Text style={[styles.cardTitle, { color: colors.foreground }]}>
              Mobile hotspot
            </Text>
            <Text style={[styles.cardSubtitle, { color: colors.mutedForeground }]}>
              Open hotspot controls
            </Text>
          </View>
          <Feather name="external-link" size={17} color={colors.mutedForeground} />
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Open Android hotspot settings"
          testID="hotspot-settings-button"
          onPress={openHotspotSettings}
          disabled={busy !== 'idle'}
          style={({ pressed }) => [
            styles.actionButton,
            { backgroundColor: colors.primary, opacity: pressed || busy !== 'idle' ? 0.78 : 1 },
          ]}
        >
          {busy === 'hotspot' ? (
            <ActivityIndicator color={colors.primaryForeground} />
          ) : (
            <>
              <Text style={[styles.actionButtonText, { color: colors.primaryForeground }]}>
                Open hotspot settings
              </Text>
              <Feather name="arrow-up-right" size={18} color={colors.primaryForeground} />
            </>
          )}
        </Pressable>
      </View>

      <View
        style={[
          styles.actionCard,
          { backgroundColor: colors.card, borderColor: colors.border },
        ]}
      >
        <View style={styles.cardTopline}>
          <View
            style={[
              styles.iconTile,
              { backgroundColor: colors.accent + '32' },
            ]}
          >
            <MaterialCommunityIcons
              name="car-connected"
              size={24}
              color={colors.accentForeground}
            />
          </View>
          <View style={styles.cardMeta}>
            <Text style={[styles.cardTitle, { color: colors.foreground }]}>
              Android Auto
            </Text>
            <Text style={[styles.cardSubtitle, { color: colors.mutedForeground }]}>
              Head unit server controls
            </Text>
          </View>
          <Feather name="external-link" size={17} color={colors.mutedForeground} />
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Open Android Auto"
          testID="android-auto-button"
          onPress={openAndroidAuto}
          disabled={busy !== 'idle'}
          style={({ pressed }) => [
            styles.secondaryButton,
            { borderColor: colors.border, opacity: pressed || busy !== 'idle' ? 0.72 : 1 },
          ]}
        >
          {busy === 'auto' ? (
            <ActivityIndicator color={colors.foreground} />
          ) : (
            <>
              <Text style={[styles.secondaryButtonText, { color: colors.foreground }]}>
                Open Android Auto
              </Text>
              <Feather name="arrow-up-right" size={18} color={colors.foreground} />
            </>
          )}
        </Pressable>
      </View>

      {message ? (
        <View
          accessibilityLiveRegion="polite"
          style={[
            styles.message,
            { backgroundColor: colors.secondary, borderColor: colors.border },
          ]}
        >
          <Feather name="info" size={17} color={colors.primary} />
          <Text style={[styles.messageText, { color: colors.foreground }]}>
            {message}
          </Text>
        </View>
      ) : null}

      <View
        style={[
          styles.noteCard,
          { backgroundColor: colors.secondary, borderColor: colors.border },
        ]}
      >
        <View style={styles.noteHeading}>
          <Feather name="shield" size={16} color={colors.primary} />
          <Text style={[styles.noteTitle, { color: colors.foreground }]}>
            Android keeps the final say
          </Text>
        </View>
        <Text style={[styles.noteText, { color: colors.mutedForeground }]}>
          Regular apps cannot switch hotspot or Android Auto’s head unit server silently. Android opens the system controls so you can confirm each change.
        </Text>
      </View>

      <Text style={[styles.footer, { color: colors.mutedForeground }]}>
        Switch state is managed by Android and is not read by this app.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 22,
    gap: 18,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
  },
  brandMark: {
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandCopy: {
    flex: 1,
    gap: 3,
  },
  eyebrow: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.4,
  },
  brandName: {
    fontSize: 16,
    fontWeight: '700',
  },
  deviceBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 7,
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  deviceBadgeText: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1,
  },
  intro: {
    gap: 9,
    paddingTop: 22,
    paddingBottom: 5,
  },
  headline: {
    fontSize: 36,
    lineHeight: 41,
    fontWeight: '700',
    letterSpacing: -1.2,
  },
  subheadline: {
    maxWidth: 330,
    fontSize: 15,
    lineHeight: 22,
  },
  sectionHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 5,
  },
  sectionLabel: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.6,
  },
  sectionLine: {
    height: 1,
    flex: 1,
  },
  actionCard: {
    borderWidth: 1,
    borderRadius: 22,
    padding: 16,
    gap: 16,
  },
  cardTopline: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconTile: {
    width: 46,
    height: 46,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardMeta: {
    flex: 1,
    gap: 4,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
  },
  cardSubtitle: {
    fontSize: 12,
  },
  actionButton: {
    minHeight: 50,
    borderRadius: 15,
    paddingHorizontal: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: '700',
  },
  secondaryButton: {
    minHeight: 50,
    borderWidth: 1,
    borderRadius: 15,
    paddingHorizontal: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  secondaryButtonText: {
    fontSize: 14,
    fontWeight: '700',
  },
  message: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    borderWidth: 1,
    borderRadius: 15,
    padding: 13,
  },
  messageText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 19,
  },
  noteCard: {
    borderWidth: 1,
    borderRadius: 18,
    padding: 15,
    gap: 8,
  },
  noteHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  noteTitle: {
    fontSize: 13,
    fontWeight: '700',
  },
  noteText: {
    fontSize: 12,
    lineHeight: 18,
  },
  footer: {
    textAlign: 'center',
    fontSize: 11,
    lineHeight: 16,
    paddingHorizontal: 10,
  },
});
