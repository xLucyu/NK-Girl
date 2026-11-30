import { EventNotFound, getData } from "@lib";
import { BaseEventCache, CurrentEventData, PreviousEvent } from "./events.cache.base";
import { API_URLS } from "@btd6/constants";
import { generateBossRush } from "@btd6/helpers";
import { BossRushResult, BossRushSettings, EventBody, EventType } from "@btd6/types";

export class BossRushCache extends BaseEventCache<EventBody, BossRushResult> {
  
  private settings?: Promise<BossRushSettings>;

  protected eventType = EventType.BossRush;
  protected url = API_URLS.Events; // only place for boss rush

  protected override getCurrentEvent(events: EventBody[], now: number, getLatest = false): EventBody | undefined {

    return super.getCurrentEvent(
      events.filter(event => event.type === "bossRush"),
      now,
      getLatest
    );
  }

  protected async getMetaData(event: EventBody): Promise<BossRushResult> {
    this.settings ??= getData<BossRushSettings>(API_URLS.BossRushSettings)
      .then(settings => {
        if (!settings?.StageScores?.length || !settings.RandomSettings?.MapDifficultyChances?.length ||
            !settings.RandomSettings.AvailableBosses?.length || !settings.RandomSettings.TowerSettings ||
            !settings.RandomSettings.BossSpecialTowers || !settings.RandomSettings.RelicChances ||
            !settings.RandomSettings.HeroChances) {
          throw new Error("Invalid Boss Rush settings response.");
        }
        return settings;
      })
      .catch(error => {
        this.settings = undefined;
        throw error;
      });

    return generateBossRush(event.id, await this.settings);
  }

  public async getCurrentForCommand(): Promise<CurrentEventData<EventBody, BossRushResult>> {
    if (this.cache) return this.cache.currentEvent;

    const events = await this.getEventData();
    const data = this.getCurrentEvent(events, Date.now(), true);
    if (!data) throw new EventNotFound();
    return { data, metaData: await this.getMetaData(data) };
  }

  protected override getPreviousEvents(): PreviousEvent[] {
    return [];
  }
  
  public getBucketPath(event: EventBody): string {
    return `Event/BossRush/${event.id}/event.json`;
  }
}