/// <reference path="../../../typings/rmmz.d.ts" />
/// <reference path="../../SystemTypeIcon/plugin/SystemTypeIcon.d.ts" />

declare namespace MZ {
  declare interface Enemy {
    level?: number;
  }
}

declare interface Game_EnemyBook {
  _pages: (Game_EnemyBookPage|null)[];
  flexPage(): void;
  percentRegisteredEnemy(): number;
  percentRegisteredDropItem(): number;
  isRegistered(enemy: MZ.Enemy): boolean;
  isDropItemRegistered(enemy: MZ.Enemy, index: number): boolean;

  register(enemyId: number): void;
  registerDropItem(enemyId: number, index: number): void;
  unregister(enemyId: number): void;
  complete(): void;
  clear(): void;
}

declare interface Game_EnemyBookPage {
  _isRegistered: boolean;
  _dropItems: boolean[];

  readonly isRegistered: boolean;

  isDropItemRegistered(index: number): boolean;
  registeredDropItemCount(enemy: MZ.Enemy): number;
  register(): void;
  registerDropItem(index: number): void;
  unregister(): void;
}

declare interface Game_System {
  _enemyBook: Game_EnemyBook;
  addToEnemyBook(enemyId: number): void;
  addDropItemToEnemyBook(enemyId: number, dropIndex: number): void;
  removeFromEnemyBook(enemyId: number): void;
  completeEnemyBook(): void;
  clearEnemyBook(): void;
  percentCompleteEnemy(): number;
  percentCompleteDrop(): number;
  isInEnemyBook(enemy: MZ.Enemy): boolean;
  isInEnemyBookDrop(enemy: MZ.Enemy, dropIndex: number): boolean;
}

declare interface Game_Enemy {
  dropItemLots(dropItem: MZ.Enemy.DropItem): boolean;
}

type Scene_BookLayoutMixIn = import("../../../common/scene/bookLayoutMixIn").Scene_BookLayoutMixInClass;

declare interface Scene_EnemyBook extends Scene_BookLayoutMixIn {
  _enemyBookWindows: EnemyBookWindows;
  createEnemyBookWindows(): void;
}

declare interface Scene_Battle extends Scene_BookLayoutMixIn {
  _enemyBookLayer: WindowLayer;
  _enemyBookWindows: EnemyBookWindows;
  _returnFromEnemyBook: Window_Selectable|null;
  createEnemyBookWindowLayer(): void;
  createEnemyBookWindows(): void;
  openEnemyBook(): void;
  closeEnemyBook(): void;
}

declare interface EnemyBookWindows {
  new(
    cancelHandler: () => void,
    parentLayer: WindowLayer,
    percentWindowRect: Rectangle,
    indexWindowRect: Rectangle,
    statusWindowRect: Rectangle,
    isInBattle: boolean
  );

  readonly indexWindow: Window_EnemyBookIndex;
  readonly statusWindow: Window_EnemyBookStatus;
  readonly percentWindow: Window_EnemyBookPercent;
}

/**
 * TODO: 拡張の時に困ったらちゃんと継承元の型をなんとかする
 */
declare interface Window_EnemyBookPercent extends Window_Base {

}

declare interface Window_EnemyBookIndex extends Window_Selectable {
  _isInBattle: boolean;
  _list: MZ.Enemy[];
  forcusOnFirst(): void;
  mustHighlight(enemy: MZ.Enemy): boolean;
  highlightColorString(enemy: MZ.Enemy): string;
  /**
   * @deprecated use hightlightColorString
   */
  highlightColor(enemy: MZ.Enemy): number;

  makeItemList(): void;

  isEnabled(index: number): boolean;
  isCurrentItemEnabled(): boolean;
  enemy(index: number): MZ.Enemy|undefined;
  currentEnemy(): MZ.Enemy|undefined;
}

/**
 * 図鑑ステータスウィンドウの表示座標設定
 * 指定しなかった項目はデフォルトの座標を使用する
 */
type Window_EnemyBookStatusOptions = {
  enemyImageX?: number;
  enemyImageY?: number;
  levelX?: number;
  levelY?: number;
  nameX?: number;
  nameY?: number;
  statusX?: number;
  statusY?: number;
  expX?: number;
  expY?: number;
  goldX?: number;
  goldY?: number;
  dropItemsX?: number;
  dropItemsY?: number;
  weakX?: number;
  weakY?: number;
  resistX?: number;
  resistY?: number;
  noEffectX?: number;
  noEffectY?: number;
  /**
   * 以下は属性/ステート/弱体を分けて表示する場合のステート及び弱体の座標
   * 属性の座標はweakX/Y, resistX/Y, noEffectX/Yを使用する
   */
  weakStateX?: number;
  weakStateY?: number;
  weakDebuffX?: number;
  weakDebuffY?: number;
  resistStateX?: number;
  resistStateY?: number;
  resistDebuffX?: number;
  resistDebuffY?: number;
  noEffectStateX?: number;
  noEffectStateY?: number;
  noEffectDebuffX?: number;
  noEffectDebuffY?: number;
  descriptionX?: number;
  descriptionY?: number;
  /**
   * ドロップアイテム名の表示幅
   */
  dropItemNameWidth?: number;
  /**
   * ドロップ確率の表示幅
   */
  dropRateWidth?: number;
};

declare interface Window_EnemyBookStatus extends Window_Selectable {
  _enemy: MZ.Enemy|null;
  _enemySprite: Sprite;
  _weakLines: number;
  _resistLines: number;
  _options: Window_EnemyBookStatusOptions;

  setOptions(options: Window_EnemyBookStatusOptions): void;
  options(): Window_EnemyBookStatusOptions;
  updateEnemySpritePosition(): void;
  enemyImageX(): number;
  enemyImageY(): number;

  drawPage(): void;
  drawLevel(x: number, y: number): void;
  drawStatus(x: number, y: number): void;
  drawExpAndGold(x: number, y: number): void;
  /**
   * @param rewardsWidth 後方互換のために残している引数。使用しない
   */
  drawDropItems(x: number, y: number, rewardsWidth?: number): void;
  /**
   * @param rewardsWidth 後方互換のために残している引数。使用しない
   */
  drawDropItem(x: number, y: number, rewardsWidth: number | undefined, dropItem: MZ.Enemy.DropItem, index: number): void;
  paramNameWidth(): number;
  paramWidth(): number;
  dropItemNameWidth(): number;
  dropRateWidth(): number;
  dropItemNameDrawableWidth(): number;
  drawWeakElementsAndStates(x: number, y: number, width: number): void;
  drawResistElementsAndStates(x: number, y: number, width: number): void;
  drawNoEffectElementsAndStates(x: number, y: number, width: number): void;
  drawNoEffectsLabel(x: number, y: number, width: number): void;

  isDevideElementStateAndDebuff(): boolean;
  isDevideResistAndNoEffect(): boolean;
  drawWeakSeparately(): void;
  drawResistSeparately(): void;
  drawNoEffectSeparately(): void;
  drawWeakElements(x: number, y: number, width: number): number;
  drawWeakStates(x: number, y: number, width: number): number;
  drawWeakDebuffs(x: number, y: number, width: number): number;
  drawResistElements(x: number, y: number, width: number): number;
  drawResistStates(x: number, y: number, width: number): number;
  drawResistDebuffs(x: number, y: number, width: number): number;
  drawNoEffectElements(x: number, y: number, width: number): number;
  drawNoEffectStates(x: number, y: number, width: number): number;
  drawNoEffectDebuffs(x: number, y: number, width: number): number;

  maxIconsPerLine(): number;
  maxIconsPerLineInWidth(width: number): number;
  drawIconList(icons: number[], x: number, y: number, maxIconsPerLine: number): number;
  drawLabelAndIcons(label: string, icons: number[], x: number, y: number, width: number, maxIconsPerLine: number): number;
  drawSeparatedLabelAndIcons(label: string, icons: number[], x: number, y: number, width: number): number;
  weakElementIcons(): number[];
  weakStateIcons(): number[];
  weakDebuffIcons(): number[];
  resistElementIcons(): number[];
  resistStateIcons(): number[];
  resistDebuffIcons(): number[];
  noEffectElementIcons(): number[];
  noEffectStateIcons(): number[];
  noEffectDebuffIcons(): number[];

  columnX(col: number): number;
  columnWidth(): number;
  levelX(): number;
  levelY(): number;
  nameX(): number;
  nameY(): number;
  statusX(): number;
  statusY(): number;
  expX(): number;
  expY(): number;
  goldX(): number;
  goldY(): number;
  dropItemsX(): number;
  dropItemsY(): number;
  weakX(): number;
  weakY(): number;
  weakAndResistWidth(): number;
  resistX(): number;
  resistY(): number;
  noEffectX(): number;
  noEffectY(): number;
  weakElementLabel(): string;
  weakStateLabel(): string;
  weakDebuffLabel(): string;
  resistElementLabel(): string;
  resistStateLabel(): string;
  resistDebuffLabel(): string;
  noEffectElementLabel(): string;
  noEffectStateLabel(): string;
  noEffectDebuffLabel(): string;
  separatedColumns(): number;
  separatedColumnX(col: number): number;
  separatedColumnWidth(): number;
  weakStateX(): number;
  weakStateY(): number;
  weakDebuffX(): number;
  weakDebuffY(): number;
  resistStateX(): number;
  resistStateY(): number;
  resistDebuffX(): number;
  resistDebuffY(): number;
  noEffectStateX(): number;
  noEffectStateY(): number;
  noEffectDebuffX(): number;
  noEffectDebuffY(): number;
  descriptionX(): number;
  descriptionY(): number;
  descriptionWidth(): number;
  expWidth(): number;
  goldWidth(): number;

  isExcludedResistState(stateId: number): boolean;
  stateRate(stateId: number): number;
}

declare interface Window_Command {
  processEnemyBook(): void;
}
