import { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Animated,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
  ViewStyle,
} from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import { Button, Segmented, Text } from '../components';
import { Icon } from '../components/Art';
import { GoogleMap } from '../components/GoogleMap';
import {
  colors as c,
  glass,
  gutter,
  radius,
  safeBottom,
  safeTop,
  typography,
} from '../design/theme';
import { locate, suggest, withTrip, type Suggestion } from '../lib/google';
import { areaOf, metres, montreal, type Place } from '../lib/place';

// A pin this far from the address is probably on the wrong building.
const FAR = 80;

function Pin({ lifted }: { lifted: boolean }) {
  const rise = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.spring(rise, {
      toValue: lifted ? -14 : 0,
      speed: 24,
      bounciness: 9,
      useNativeDriver: false,
    }).start();
  }, [lifted, rise]);
  return (
    <View pointerEvents="none" style={s.pin}>
      <View style={[s.shadow, lifted && { opacity: 0.35 }]} />
      <Animated.View style={{ transform: [{ translateY: rise }] }}>
        <Svg width={52} height={62} viewBox="-26 -56 52 62">
          <Path
            d="M0 0C-6-11-22-21-22-34a22 22 0 1 1 44 0C22-21 6-11 0 0Z"
            fill={c.primary}
            stroke={c.white}
            strokeWidth={3}
          />
          <Circle cy={-34} r={7} fill={c.white} />
        </Svg>
      </Animated.View>
    </View>
  );
}

// Two steps on one live map: find the address, then put the pin on the driveway.
export function Start({
  place: saved,
  back,
  save,
}: {
  place?: Place;
  back: () => void;
  save: (place: Place) => void;
}) {
  const [query, setQuery] = useState(saved?.street ?? '');
  const [found, setFound] = useState<Suggestion[]>([]);
  const [message, setMessage] = useState('');
  const [address, setAddress] = useState<Place | undefined>(saved);
  const [pin, setPin] = useState<Place | undefined>(saved);
  const [lifted, setLifted] = useState(false);
  const [satellite, setSatellite] = useState(true);
  const [busy, setBusy] = useState(false);
  const [sheet, setSheet] = useState(0);
  const input = useRef<TextInput>(null);
  const needsNumber = useRef(false);
  const canLocate =
    Platform.OS === 'web' && window.isSecureContext && !!navigator.geolocation;

  // Runs after the street is in the field, otherwise the cursor jumps to the end.
  useEffect(() => {
    if (!needsNumber.current) return;
    needsNumber.current = false;
    const field = input.current;
    field?.focus();
    // On the web the ref is the browser's own input.
    if (field && 'setSelectionRange' in field)
      (field as unknown as HTMLInputElement).setSelectionRange(0, 0);
    else field?.setSelection(0, 0);
  }, [query]);

  // Asks Google once typing pauses, and drops answers to older text.
  useEffect(() => {
    const text = query.trim();
    if (address || text.length < 3) {
      setFound([]);
      return;
    }
    let current = true;
    const timer = setTimeout(async () => {
      try {
        const list = await suggest(text);
        if (!current) return;
        setFound(list);
        setMessage(list.length ? '' : 'Aucune adresse trouvée.');
      } catch {
        if (current) setMessage('La recherche ne répond pas. Réessaie.');
      }
    }, 220);
    return () => {
      current = false;
      clearTimeout(timer);
    };
  }, [query, address]);

  function type(text: string) {
    setQuery(text);
    setMessage('');
    setAddress(undefined);
  }
  function choose(place: Place) {
    input.current?.blur();
    setQuery(place.street);
    setAddress(place);
    setPin(place);
    setMessage('');
  }
  async function pick(suggestion: Suggestion) {
    setBusy(true);
    try {
      const place = await suggestion.pick();
      if (place) choose(place);
      else {
        // A street without a door number: put the cursor in front of it.
        setQuery(` ${suggestion.main}, ${suggestion.secondary}`);
        needsNumber.current = true;
      }
    } catch {
      setMessage('Cette adresse ne s’ouvre pas. Réessaie.');
    }
    setBusy(false);
  }
  function useMyPosition() {
    setBusy(true);
    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        const place = await locate({
          lat: coords.latitude,
          lng: coords.longitude,
        }).catch(() => undefined);
        if (place) choose(place);
        else setMessage('Aucune adresse à cet endroit. Écris-la.');
        setBusy(false);
      },
      () => {
        setMessage('Position non disponible. Écris ton adresse.');
        setBusy(false);
      },
      { enableHighAccuracy: true, timeout: 10000 },
    );
  }
  async function finish() {
    if (!pin) return;
    setBusy(true);
    save(await withTrip(pin));
  }

  const adjusting = !!address && !!pin;
  const far = adjusting && metres(address, pin) > FAR;
  return (
    <View style={{ flex: 1 }}>
      {/* Stops above the sheet so the Google logo stays visible. */}
      <View style={[s.map, { bottom: adjusting ? sheet : 0 }]}>
        <GoogleMap
          center={pin ?? montreal}
          zoom={adjusting ? 19 : pin ? 15 : 12}
          satellite={adjusting && satellite}
          interactive
          onMove={() => setLifted(true)}
          onSettle={(center) => {
            setLifted(false);
            if (adjusting) setPin({ ...pin, ...center });
          }}
        />
        {adjusting && <Pin lifted={lifted} />}
      </View>

      <View style={s.top} pointerEvents="box-none">
        <View style={s.search}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Retour"
            onPress={back}
            style={s.touch}
          >
            <Icon name="back" color={c.text} weight={2.1} />
          </Pressable>
          <TextInput
            ref={input}
            accessibilityLabel="Adresse à déneiger"
            placeholder="Ton adresse à déneiger"
            placeholderTextColor={c.muted}
            autoComplete="off"
            autoCorrect={false}
            autoFocus={!saved}
            value={query}
            onChangeText={type}
            onSubmitEditing={() => found[0] && pick(found[0])}
            returnKeyType="search"
            style={s.input}
          />
          {busy && !adjusting ? (
            <ActivityIndicator color={c.accent} style={s.touch} />
          ) : (
            query !== '' && (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Effacer l’adresse"
                onPress={() => {
                  type('');
                  input.current?.focus();
                }}
                style={s.touch}
              >
                <Icon name="close" size={20} color={c.muted} />
              </Pressable>
            )
          )}
        </View>

        {!adjusting && (
          <View style={s.results}>
            <ScrollView keyboardShouldPersistTaps="handled">
              {query.trim().length < 3 && (
                <View style={s.intro}>
                  <Text variant="h2">Où faut-il déneiger?</Text>
                  <Text color={c.muted}>
                    Écris ton adresse et choisis-la dans la liste.
                  </Text>
                </View>
              )}
              {canLocate && query === '' && (
                <Pressable
                  accessibilityRole="button"
                  onPress={useMyPosition}
                  style={s.result}
                >
                  <Icon name="target" color={c.accent} />
                  <Text variant="label" color={c.accent}>
                    Utiliser ma position
                  </Text>
                </Pressable>
              )}
              {found.length > 0 && !/^\s*\d/.test(query) && (
                <Text
                  color={c.accent}
                  style={{ padding: 16, paddingBottom: 6 }}
                >
                  Ajoute ton numéro de porte devant la rue.
                </Text>
              )}
              {found.map((item) => (
                <Pressable
                  key={item.id}
                  accessibilityRole="button"
                  onPress={() => pick(item)}
                  style={({ pressed }) => [
                    s.result,
                    pressed && { backgroundColor: c.pressed },
                  ]}
                >
                  <Icon name="pin" color={c.accent} />
                  <View style={{ flex: 1 }}>
                    <Text>{item.main}</Text>
                    <Text variant="caption" color={c.muted} numberOfLines={1}>
                      {item.secondary}
                    </Text>
                  </View>
                </Pressable>
              ))}
              {message !== '' && (
                <Text
                  accessibilityLiveRegion="polite"
                  color={c.muted}
                  style={{ padding: 16 }}
                >
                  {message}
                </Text>
              )}
            </ScrollView>
          </View>
        )}
      </View>

      {adjusting && (
        <>
          <Segmented
            options={['Satellite', 'Plan'] as const}
            value={satellite ? 'Satellite' : 'Plan'}
            onChange={(mode) => setSatellite(mode === 'Satellite')}
            style={[glass, s.modes, { bottom: sheet + 28 }]}
          />
          <View
            style={s.sheet}
            onLayout={({ nativeEvent }) => setSheet(nativeEvent.layout.height)}
          >
            <View style={{ gap: 2 }}>
              <Text variant="h2">Place l’épingle sur ton entrée</Text>
              <Text color={far ? c.warning : c.muted}>
                {far
                  ? 'L’épingle est loin de ton adresse. Vérifie que c’est la bonne entrée.'
                  : 'Glisse la carte. L’équipe ira exactement là.'}
              </Text>
            </View>
            <View style={s.address}>
              <Icon name="pin" color={c.accent} />
              <View style={{ flex: 1 }}>
                <Text>{address.street}</Text>
                <Text variant="caption" color={c.muted}>
                  {areaOf(address.street, address)}
                </Text>
              </View>
            </View>
            <Button
              title={busy ? 'Un instant…' : 'C’est mon entrée'}
              disabled={busy || lifted}
              onPress={finish}
            />
          </View>
        </>
      )}
    </View>
  );
}

const s = StyleSheet.create({
  map: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: c.ground,
  },
  pin: {
    position: 'absolute',
    left: '50%',
    top: '50%',
    width: 52,
    height: 62,
    marginLeft: -26,
    marginTop: -56,
  },
  shadow: {
    position: 'absolute',
    left: 18,
    top: 53,
    width: 16,
    height: 6,
    borderRadius: 8,
    opacity: 0.6,
    backgroundColor: '#000000',
  },
  top: {
    flex: 1,
    paddingHorizontal: gutter,
    paddingTop: safeTop(8),
    gap: 10,
  },
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 50,
    paddingHorizontal: 3,
    borderRadius: 26,
    borderWidth: 1,
    borderColor: c.edge,
    backgroundColor: c.surface,
  },
  input: {
    ...typography.body,
    flex: 1,
    minWidth: 0,
    minHeight: 44,
    color: c.text,
    ...(Platform.OS === 'web' &&
      ({ outlineStyle: 'none' } as unknown as ViewStyle)),
  },
  touch: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  results: {
    maxHeight: 340,
    overflow: 'hidden',
    borderRadius: radius.card,
    borderWidth: 1,
    borderColor: c.edge,
    backgroundColor: c.surface,
  },
  intro: { padding: 18, gap: 4 },
  result: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    minHeight: 64,
    paddingHorizontal: 18,
    paddingVertical: 10,
  },
  modes: { position: 'absolute', right: 14, width: 190, height: 42 },
  sheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    gap: 16,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: safeBottom(24),
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    backgroundColor: c.surface,
  },
  address: { flexDirection: 'row', alignItems: 'center', gap: 14 },
});
