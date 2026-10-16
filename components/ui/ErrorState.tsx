import { Text, View } from "react-native";
import { colors } from "../../constants/colors";
import { AppButton } from "./AppButton";

export interface ErrorStateProps { title?: string; message: string; onRetry?: () => void; retryLabel?: string; }
export function ErrorState({ title = "Something went wrong", message, onRetry, retryLabel = "Try again" }: ErrorStateProps) { return <View style={{ minHeight: 180, alignItems: "center", justifyContent: "center", padding: 24, gap: 10 }}><Text accessibilityRole="header" style={{ color: colors.text, fontSize: 17, fontWeight: "700", textAlign: "center" }}>{title}</Text><Text accessibilityRole="alert" style={{ color: colors.muted, fontSize: 13, textAlign: "center", lineHeight: 20 }}>{message}</Text>{onRetry ? <AppButton label={retryLabel} variant="secondary" onPress={onRetry} /> : null}</View>; }
