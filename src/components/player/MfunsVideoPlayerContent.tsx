import { onMount, onCleanup, createSignal, createEffect, For } from "solid-js";
import {
  Player,
  version as playerVersion,
} from "../../scripts/mfuns-player-meon/standard-player.es.js";
import type * as MfunsPlayer from "mfuns-player-meon/mfuns-player/video-page-player.js";
import { netdiskLink } from "@utils/resolveLink.js";
import "./video-player.scss";

declare global {
  interface Window {
    player: MfunsPlayer.Player | null;
  }
}

export default function VideoPlayerContent({
  title,
  videoParts,
  themeColor,
}: {
  title: string;
  videoParts: string[];
  themeColor?: string;
}) {
  let container: HTMLDivElement | undefined;
  const [urls, setUrls] = createSignal<string[] | null>(null);

  // Load URLs
  onMount(() => {
    const abortController = new AbortController();
    (async () => {
      const resolvedUrls = await Promise.all(
        videoParts.map((url) => netdiskLink(url, abortController.signal)),
      );
      setUrls(resolvedUrls);
    })();

    onCleanup(() => {
      abortController.abort();
    });
  });

  // Initialize player
  createEffect(() => {
    const urlList = urls();
    if (!urlList) return;

    let player: MfunsPlayer.Player | null =
      new (Player as any as typeof MfunsPlayer.Player)({
        container: container,
        video: {
          title: title,
          list: urlList.map((u) => ({
            url: u,
          })),
        },
        autoPart: true,
        autoplay: true,
        contextMenu: {
          list: [
            {
              content: "下载视频...",
              onClick: (player) => {
                const url = player.getVideoInfo().url;
                url
                  ? window.open(url)
                  : player.toast!("视频下载链接不存在！", 5000);
              },
            },
            {
              content: "快捷键说明",
              onClick: (player) => {
                player.plugins.hotkeyInfo?.toggle(true);
              },
            },
            {
              content: `Mfuns Player v${playerVersion}`,
              onClick: (player) => {
                (player.plugins as any).about?.toggle(true);
              },
            },
          ],
        },
        modal: {
          panels: ["about", "hotkeyInfo"],
        },
        theme: themeColor
          ? {
              primaryColor: themeColor,
              secondaryColor: themeColor,
            }
          : undefined,
      });
    window.player = player;

    onCleanup(() => {
      player?.destroy();
      player = null;
      window.player = null;
    });
  });

  return <div id="videoplayer-container" ref={container}></div>;
}
