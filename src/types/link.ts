import type { ObjectId } from "mongodb";

/** 화면에 그리는 링크 카드 한 장 */
export type LinkItem = {
  id: string;
  title: string;
  url: string;
  /** 카드 왼쪽에 보이는 이모지 (선택) */
  icon?: string;
  order: number;
};

/** MongoDB `links` 컬렉션 문서 (PRD 6장) */
export type LinkDoc = {
  _id: ObjectId;
  title: string;
  url: string;
  icon?: string;
  order: number;
  clicks: number;
  createdAt: Date;
};

export type Profile = {
  name: string;
  bio: string;
  /** public/ 아래 이미지 경로. 없으면 이니셜 아바타를 보여 줍니다. */
  image?: string;
  /** 관심 태그 (알약 모양 칩으로 표시) */
  tags?: string[];
};
