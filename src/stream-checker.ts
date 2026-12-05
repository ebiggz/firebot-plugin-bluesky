import firebot from "@crowbartools/firebot-types";
import { TypedEmitter } from "tiny-typed-emitter";

class StreamChecker extends TypedEmitter<{
  liveStatusUpdate: (isLive: boolean) => void;
}> {
  private checkInterval: NodeJS.Timeout | null = null;

  public isLive: boolean = false;

  private async checkIfStreamerIsLive(): Promise<boolean> {
    try {
      const stream =
        await firebot.twitch.api.streams.getStreamersCurrentStream();

      return !!stream;
    } catch (error) {
      return false;
    }
  }

  public startChecking() {
    if (this.checkInterval) {
      clearInterval(this.checkInterval);
    }

    this.checkInterval = setInterval(async () => {
      const currentlyLive = await this.checkIfStreamerIsLive();
      this.isLive = currentlyLive;
      this.emit("liveStatusUpdate", this.isLive);
    }, 30000); // Check every 30 seconds
  }
}

export const streamChecker = new StreamChecker();
