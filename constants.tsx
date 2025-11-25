import { Palette, Megaphone, Headset } from 'lucide-react';
import { OptionPlan } from './types';

export const BASIC_PLAN_FEATURES = [
  "BASEアカウント開設代行",
  "基本テンプレート適用",
  "商品登録レクチャー (Zoom 30分)",
  "特定商取引法ページの作成サポート",
  "送料・決済設定サポート"
];

export const OPTION_PLANS: OptionPlan[] = [
  {
    id: 'design',
    title: 'デザインPlus+',
    description: '他と差がつく！オリジナルバナー＆ロゴ作成でブランド力UP。',
    icon: Palette,
    color: 'bg-pop-red',
    badge: '人気No.1'
  },
  {
    id: 'marketing',
    title: '集客スターター',
    description: 'Instagram連携設定とSEO対策の基礎を伝授します。',
    icon: Megaphone,
    color: 'bg-pop-purple',
    badge: 'おすすめ'
  },
  {
    id: 'support',
    title: '運営あんしん',
    description: 'オープン後1ヶ月間のチャットサポート＆アクセス解析。',
    icon: Headset,
    color: 'bg-pop-green',
    badge: '初心者向け'
  }
];