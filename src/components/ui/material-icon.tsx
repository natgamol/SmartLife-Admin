import {Text} from 'react-native';

export function MaterialIcon({name, color = '#2c341b', size = 22}: {name: string; color?: string; size?: number}) {
  return <Text style={{color, fontFamily: 'MaterialSymbols_400Regular', fontSize: size, lineHeight: size}}>{name}</Text>;
}
