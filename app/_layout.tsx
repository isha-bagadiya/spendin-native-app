// app/_layout.tsx
import { Slot } from 'expo-router';

export default function Layout() {
  // Just render whatever child (index.tsx) outputs
  return <Slot />;
}
