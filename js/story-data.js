export const storyAssets={"env.ssp01.street.wide.v01": "./assets/story/ssp01-street.webp", "env.ssp01.stall.medium.v01": "./assets/story/ssp01-stall.webp", "prop.ssp01.radio.detail.v01": "./assets/story/ssp01-radio.webp", "env.ssp01.practice.wide.v01": "./assets/story/ssp01-practice.webp", "env.ssp01.practice.arena.v01": "./assets/stages/community.webp", "char.taku.battle.v01": "./assets/campaign/buzz-attack.webp"};
export const stories={
  "ssp01": {
    "schemaVersion": "1.1",
    "chapterLabel": "CHAPTER 01",
    "fallbackBackground": "env.ssp01.practice.wide.v01",
    "approval": "internal-trial-draft",
    "stageId": "ssp01",
    "title": "街頭的節奏",
    "location": "鴨寮街",
    "entry": "arrival",
    "engineBaseline": "0.63/063r1",
    "note": "Fictional repair stall, characters and practice room. Draft dialogue, not approved canon. Proposed scene contract; not a live game script. Unlock determined only by native win settlement.",
    "scenes": [
      {
        "id": "arrival",
        "type": "dialogue",
        "background": "env.ssp01.street.wide.v01",
        "shot": "wide",
        "lines": [
          {
            "speaker": "Haru",
            "characterAsset": "char.haru.story.v01",
            "emotion": "curious",
            "text": "練習前還有一點時間。那邊好像很熱鬧。"
          },
          {
            "speaker": "Nagi",
            "characterAsset": "char.nagi.story.v01",
            "emotion": "calm",
            "text": "是鴨寮街。你聽，除了叫賣聲，還有收音機的聲音。"
          }
        ],
        "next": "encounter",
        "cues": [
          "audio.ssp01.market.v01"
        ]
      },
      {
        "id": "encounter",
        "type": "dialogue",
        "background": "env.ssp01.stall.medium.v01",
        "shot": "medium",
        "lines": [
          {
            "speaker": "電器叔",
            "characterAsset": "char.uncle.story.v01",
            "emotion": "neutral",
            "text": "咦？頭先仲有聲㗎……"
          },
          {
            "speaker": "阿拓",
            "characterAsset": "char.taku.story.v01",
            "emotion": "confident",
            "text": "等我嚟啦，轉快啲實得！"
          },
          {
            "speaker": "Haru",
            "characterAsset": "char.haru.story.v01",
            "emotion": "curious",
            "text": "是在修收音機嗎？"
          }
        ],
        "next": "discovery",
        "cues": []
      },
      {
        "id": "discovery",
        "type": "dialogue",
        "background": "prop.ssp01.radio.detail.v01",
        "shot": "detail",
        "lines": [
          {
            "speaker": "電器叔",
            "characterAsset": "char.uncle.story.v01",
            "emotion": "neutral",
            "text": "唔係快就得，慢慢扭，搵啱個位。"
          },
          {
            "speaker": "Nagi",
            "characterAsset": "char.nagi.story.v01",
            "emotion": "smile",
            "text": "原來要先聽清楚，再調整。"
          }
        ],
        "next": "radio_success",
        "cues": [
          "audio.ssp01.radio.v01"
        ]
      },
      {
        "id": "radio_success",
        "type": "dialogue",
        "background": "env.ssp01.stall.medium.v01",
        "shot": "reaction",
        "lines": [
          {
            "speaker": "電器叔",
            "characterAsset": "char.uncle.story.v01",
            "emotion": "smile",
            "text": "有聲喇！阿拓，你打波都係咁心急。"
          },
          {
            "speaker": "阿拓",
            "characterAsset": "char.taku.story.v01",
            "emotion": "confident",
            "text": "我打波快先有着數㗎。喂，你哋都有球拍？"
          }
        ],
        "next": "challenge",
        "cues": []
      },
      {
        "id": "challenge",
        "type": "dialogue",
        "background": "env.ssp01.practice.wide.v01",
        "shot": "medium",
        "lines": [
          {
            "speaker": "阿拓",
            "characterAsset": "char.taku.story.v01",
            "emotion": "confident",
            "text": "嚟我哋練習室試兩球？五分，夠唔夠膽？"
          },
          {
            "speaker": "Haru",
            "characterAsset": "char.haru.story.v01",
            "emotion": "determined",
            "text": "好！我想看看自己的反應能不能跟上。"
          },
          {
            "speaker": "Nagi",
            "characterAsset": "char.nagi.story.v01",
            "emotion": "calm",
            "text": "先看清楚來球，不用每球都急着搶攻。"
          }
        ],
        "next": "battle",
        "cues": [
          "audio.ssp01.room.v01"
        ]
      },
      {
        "id": "battle",
        "type": "battle",
        "stageId": "ssp01",
        "target": 5,
        "opponentStyle": "fast",
        "opponent": "TAKU",
        "arena": "env.ssp01.practice.arena.v01",
        "opponentArt": "char.taku.battle.v01",
        "onWin": "win",
        "onLose": "lose"
      },
      {
        "id": "win",
        "type": "dialogue",
        "background": "env.ssp01.practice.wide.v01",
        "shot": "reaction",
        "lines": [
          {
            "speaker": "阿拓",
            "characterAsset": "char.taku.story.v01",
            "emotion": "smile",
            "text": "估唔到你越打越定！下次再嚟。"
          },
          {
            "speaker": "Haru",
            "characterAsset": "char.haru.story.v01",
            "emotion": "smile",
            "text": "原來跟上節奏，不等於每一次都要搶快。"
          }
        ],
        "next": "resolution",
        "cues": []
      },
      {
        "id": "resolution",
        "type": "dialogue",
        "background": "env.ssp01.stall.medium.v01",
        "shot": "medium",
        "lines": [
          {
            "speaker": "電器叔",
            "characterAsset": "char.uncle.story.v01",
            "emotion": "smile",
            "text": "收音機修好喇。你哋慢慢行，下次再過嚟！"
          },
          {
            "speaker": "Nagi",
            "characterAsset": "char.nagi.story.v01",
            "emotion": "smile",
            "text": "今天多了一個值得記住的地方。"
          }
        ],
        "next": "discovery_log",
        "cues": []
      },
      {
        "id": "discovery_log",
        "type": "discovery",
        "discoveryNumber": "001",
        "asset": "prop.ssp01.radio.detail.v01",
        "title": "鴨寮街・舊物的新聲音",
        "fact": "鴨寮街的商店和攤檔售賣新舊電子零件、電器及影音器材。",
        "source": "https://www.gohk.gov.hk/en/spots/spot_detail.php?spot=Apliu+Street+Flea+Market",
        "next": "complete"
      },
      {
        "id": "complete",
        "type": "exit",
        "destination": "map",
        "unlockNext": true
      },
      {
        "id": "lose",
        "type": "dialogue",
        "background": "env.ssp01.practice.wide.v01",
        "shot": "reaction",
        "lines": [
          {
            "speaker": "Haru",
            "characterAsset": "char.haru.story.v01",
            "emotion": "disappointed",
            "text": "我還沒抓住他的節奏。"
          },
          {
            "speaker": "Nagi",
            "characterAsset": "char.nagi.story.v01",
            "emotion": "calm",
            "text": "不急。試試先把球穩穩送回去。"
          },
          {
            "speaker": "阿拓",
            "characterAsset": "char.taku.story.v01",
            "emotion": "smile",
            "text": "休息一陣再打啦，我等你。"
          }
        ],
        "next": "retry",
        "cues": []
      },
      {
        "id": "retry",
        "type": "choice",
        "options": [
          {
            "label": "再戰",
            "next": "battle"
          },
          {
            "label": "返回地區",
            "next": "return"
          }
        ]
      },
      {
        "id": "return",
        "type": "exit",
        "destination": "map",
        "unlockNext": false
      }
    ]
  }
};
