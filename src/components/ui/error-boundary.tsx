import { Component, type ReactNode } from 'react';
import { Pressable, Text, View } from 'react-native';

type Props = { children: ReactNode };
type State = { error: Error | null };

export class ErrorBoundary extends Component<Props, State> {
  override state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  override componentDidCatch(error: Error) {
    if (__DEV__) console.error('[ErrorBoundary]', error);
  }

  reset = () => this.setState({ error: null });

  override render() {
    if (this.state.error) {
      return (
        <View className="flex-1 items-center justify-center bg-background p-6">
          <Text className="font-display-bold text-2xl text-foreground">Something went wrong</Text>
          <Text className="mt-2 text-center text-foreground/70">
            {this.state.error.message}
          </Text>
          <Pressable
            onPress={this.reset}
            className="mt-6 rounded-2xl border-2 border-foreground bg-primary px-5 py-3"
          >
            <Text className="font-display-bold text-primary-foreground">Try again</Text>
          </Pressable>
        </View>
      );
    }
    return this.props.children;
  }
}
