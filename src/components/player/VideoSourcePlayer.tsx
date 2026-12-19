import { createSignal, For, Match, Switch } from "solid-js";
import type { VideoData } from "@utils/types";
import "./video-player.scss";
import VideoPlayerContent from "./MfunsVideoPlayerContent";

function getVideoIframeSrc(source: string, data: VideoData, part: number = 1) {
  switch (source) {
    case "bilibili": {
      const av = data.links.av;
      const bv = data.links.bv;
      return `//player.bilibili.com/player.html?${av ? `aid=${av}&` : ""}${
        bv ? `bvid=${bv}&` : ""
      }page=${part}`;
    }
    case "acfun": {
      const ac = data.links.ac;
      return `https://www.acfun.cn/player/ac${ac}`;
    }
    case "mfuns": {
      const mv = data.links.mv;
      return `https://www.mfuns.net/embed/${mv}`;
    }
    default:
      return "";
  }
}

const sourceNames = new Map([
  ["bilibili", "Bilibili"],
  ["acfun", "AcFun"],
  ["mfuns", "Mfuns"],
  ["netdisk", "网盘"],
]);

const iframeSources = new Set(["bilibili", "acfun", "mfuns"]);

function getAvailableSources(data: VideoData) {
  const sources: string[] = [];
  data.videoParts?.length && sources.push("netdisk");
  (data.links.av || data.links.bv) && sources.push("bilibili");
  data.links.ac && sources.push("acfun");
  data.links.mv && sources.push("mfuns");
  return sources;
}

export default function VideoSourcePlayer({ data }: { data: VideoData }) {
  const availableSources = getAvailableSources(data);
  const [source, setSource] = createSignal(availableSources[0] || "bilibili");

  return (
    <div class="videoplayer videoplayer--source">
      <Switch fallback={<div>无法从视频源播放该视频</div>}>
        <Match when={source() == "netdisk"}>
          <VideoPlayerContent
            title={data.title}
            videoParts={data.videoParts || []}
            themeColor={data.themeColor || undefined}
          />
        </Match>
        <Match when={iframeSources.has(source())}>
          <iframe
            id="videoplayer-embed"
            src={getVideoIframeSrc(source(), data)}
            scrolling="no"
            frameborder="no"
            allowfullscreen={true}
          ></iframe>
        </Match>
      </Switch>

      <hr />
      <div class="videoplayer-toolbar">
        <div
          class="videoplayer-toolbar-group videoplayer-toolbar-group--left"
          data-layout="left"
        >
          <div>播放源：</div>
          <ul class="videoplayer-toolbar-sources">
            <For each={availableSources}>
              {(s) => (
                <li
                  onClick={() => {
                    setSource(s);
                  }}
                  class={source() === s ? "is-active" : ""}
                >
                  {sourceNames.get(s) || s}
                </li>
              )}
            </For>
          </ul>
        </div>
      </div>
    </div>
  );
}
