import {
  Button,
  FormField,
  Rows,
  Select,
  Text,
  Title,
} from "@canva/app-ui-kit";
import {
  addElementAtCursor,
  addElementAtPoint,
} from "@canva/design";
import { requestOpenExternalUrl } from "@canva/platform";
import { useFeatureSupport } from "@canva/app-hooks";
import { useState } from "react";
import * as styles from "styles/components.css";

type ToolId = "home" | "stickerAssistant";
type StickerBoardType = "貼圖圖片";
type GuidelineType = "靜態貼圖";
type SectionKey = "flow" | "safety" | "guideline" | "checklist";

const LINE_STICKER_GUIDELINE_URL =
  "https://creator.line.me/zh-hant/guideline/sticker/";

const stickerBoardOptions: { value: StickerBoardType; label: string }[] = [
  { value: "貼圖圖片", label: "貼圖圖片 370 × 320 px（含 10px 留白）" },
];

const guidelineOptions: { value: GuidelineType; label: GuidelineType }[] = [
  { value: "靜態貼圖", label: "靜態貼圖" },
];

const stickerBoardSpec = {
  width: 370,
  height: 320,
  margin: 10,
};

const checklistItems = [
  "已從 nxn 圖中裁切單張貼圖",
  "已完成去背",
  "已放進 370 × 320 貼圖畫布",
  "主要圖像沒有貼邊",
  "已確認文字清楚可讀",
  "已刪除安全區底板",
  "已匯出透明 PNG",
];

function AppPanelCard({
  title,
  description,
  buttonText,
  onClick,
}: {
  title: string;
  description: string;
  buttonText: string;
  onClick: () => void;
}) {
  return (
    <div
      style={{
        border: "1px solid #e7e2d8",
        borderRadius: 16,
        padding: 14,
        background: "#fffaf2",
        boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
      }}
    >
      <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 6 }}>{title}</div>
      <div style={{ fontSize: 13, lineHeight: 1.55, marginBottom: 12, color: "#555" }}>
        {description}
      </div>
      <Button variant="primary" stretch onClick={onClick}>
        {buttonText}
      </Button>
    </div>
  );
}

function InfoBox({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        border: "1px solid #e5e5e5",
        borderRadius: 14,
        padding: 12,
        background: "#ffffff",
      }}
    >
      <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 8 }}>{title}</div>
      <div
        style={{
          fontSize: 13,
          lineHeight: 1.65,
          color: "#333",
          whiteSpace: "pre-wrap",
        }}
      >
        {children}
      </div>
    </div>
  );
}

function BackButton({ onBack }: { onBack: () => void }) {
  return (
    <Button variant="secondary" onClick={onBack}>
      ← 回工具首頁
    </Button>
  );
}

function HomePage({ onOpenTool }: { onOpenTool: (tool: ToolId) => void }) {
  return (
    <Rows spacing="2u">
      <div
        style={{
          borderRadius: 18,
          padding: 16,
          background: "linear-gradient(135deg, #fff4df 0%, #f5efe5 100%)",
          border: "1px solid #eadfce",
        }}
      >
        <Title size="small">小步 Helper</Title>
        <Text>
          把小步常用的流程整理成 Canva 裡的小工具。
        </Text>
      </div>

      <AppPanelCard
        title="LINE 貼圖製作助手"
        description="在 Canva 內查看製作流程、加入貼圖安全區底板、查看製作準則，並搭配 check list 完成貼圖製作。"
        buttonText="開啟貼圖助手"
        onClick={() => onOpenTool("stickerAssistant")}
      />    </Rows>
  );
}

async function addSimpleText(
  canAddAtCursor: boolean,
  canAddAtPoint: boolean,
  text: string,
  align: "start" | "center" = "start",
  fontSize = 24,
) {
  if (canAddAtCursor) {
    await addElementAtCursor({
      type: "text",
      children: [text],
      color: "#111111",
      fontWeight: "bold",
      textAlign: align,
    });
    return;
  }

  if (canAddAtPoint) {
    await addElementAtPoint({
      type: "text",
      children: [text],
      top: 40,
      left: 40,
      width: 560,
      fontSize,
      color: "#111111",
      textAlign: align,
      fontWeight: "bold",
    });
  }
}

async function addStickerSafetyBoard() {
  const spec = stickerBoardSpec;

  await addElementAtPoint({
    type: "shape",
    top: 0,
    left: 0,
    width: spec.width,
    height: spec.height,
    viewBox: {
      top: 0,
      left: 0,
      width: spec.width,
      height: spec.height,
    },
    paths: [
      {
        d: `M 0 0 H ${spec.width} V ${spec.height} H 0 Z`,
        fill: {
          dropTarget: false,
          color: "#FEE8C6",
        },
      },
      {
        d: `M ${spec.margin} ${spec.margin} H ${spec.width - spec.margin} V ${spec.height - spec.margin
          } H ${spec.margin} Z`,
        fill: {
          dropTarget: false,
          color: "#EDEDED",
        },
      },
    ],
  });
}

function CollapsibleSection({
  title,
  isOpen,
  onToggle,
  children,
}: {
  title: string;
  isOpen: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        border: "1px solid #e5e5e5",
        borderRadius: 14,
        background: "#ffffff",
        overflow: "hidden",
      }}
    >
      <button
        type="button"
        onClick={onToggle}
        style={{
          width: "100%",
          border: "none",
          background: "#fffaf2",
          padding: "12px 14px",
          textAlign: "left",
          fontSize: 14,
          fontWeight: 700,
          cursor: "pointer",
          color: "#222",
        }}
      >
        {isOpen ? "▼ " : "▶ "} {title}
      </button>

      {isOpen && (
        <div style={{ padding: 14, borderTop: "1px solid #f0f0f0" }}>
          {children}
        </div>
      )}
    </div>
  );
}

function GuidelinePanel({ guidelineType }: { guidelineType: GuidelineType }) {
  if (guidelineType !== "靜態貼圖") {
    return null;
  }

  return (
    <Rows spacing="1u">
      <Button
        variant="secondary"
        stretch
        onClick={() =>
          requestOpenExternalUrl({
            url: LINE_STICKER_GUIDELINE_URL,
          })
        }
      >
        前往 LINE 官方製作準則
      </Button>

      <InfoBox title="製作準則｜靜態貼圖">
        <div>
          <strong>所需圖片</strong>
          {"\n"}主圖片：1 張，尺寸 240 × 240 px
          {"\n"}貼圖圖片：8、16、24、32、40 張，最大尺寸 370 × 320 px
          {"\n"}聊天室標籤圖片：1 張，尺寸 96 × 74 px
        </div>

        <div style={{ marginTop: 12 }}>
          <strong>圖片格式</strong>
          {"\n"}格式：PNG
          {"\n"}背景：透明背景
          {"\n"}色彩模式：RGB
          {"\n"}單張圖片大小：建議 1MB 以下
          {"\n"}壓縮後 ZIP 檔：建議 60MB 以下
        </div>

        <div style={{ marginTop: 12 }}>
          <strong>文字內容</strong>
          {"\n"}創作者名稱：50 字以內
          {"\n"}貼圖名稱：40 字以內
          {"\n"}貼圖說明：160 字以內
          {"\n"}版權標示：50 字以內，請輸入英文或數字
        </div>

        <div style={{ marginTop: 12 }}>
          <strong>圖片留白</strong>
          {"\n"}10px 左右的留白主要適用於「貼圖圖片」本體。
          {"\n"}主圖片與聊天室標籤圖片請依官方尺寸製作，並保持主視覺清楚、置中。
          {"\n"}貼圖圖片的角色、文字與裝飾元素不要貼齊上下左右邊緣，避免在聊天室裡被裁切或顯得太擁擠。
        </div>

        <div style={{ marginTop: 12 }}>
          <strong>建議避免的內容</strong>
          {"\n"}日常聊天中不易使用的內容，例如風景、物體、過於抽象的圖像。
          {"\n"}辨識度太低、縮小後難以看清楚的圖片。
          {"\n"}違反公序良俗、含攻擊性、過度暴力、色情、歧視或令人不適的內容。
        </div>
      </InfoBox>
    </Rows>
  );
}

function StickerAssistantTool({
  onBack,
  canAddAtCursor,
  canAddAtPoint,
}: {
  onBack: () => void;
  canAddAtCursor: boolean;
  canAddAtPoint: boolean;
}) {
  const [boardType, setBoardType] = useState<StickerBoardType>("貼圖圖片");
  const [guidelineType, setGuidelineType] = useState<GuidelineType>("靜態貼圖");

  const [openSections, setOpenSections] = useState<Record<SectionKey, boolean>>({
    flow: true,
    safety: false,
    guideline: false,
    checklist: false,
  });

  const [checkedItems, setCheckedItems] = useState<boolean[]>(
    checklistItems.map(() => false),
  );

  const spec = stickerBoardSpec;
  const safeWidth = spec.width - spec.margin * 2;
  const safeHeight = spec.height - spec.margin * 2;

  const toggleSection = (key: SectionKey) => {
    setOpenSections((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const toggleChecklistItem = (index: number) => {
    setCheckedItems((prev) => prev.map((item, i) => (i === index ? !item : item)));
  };

  const resetChecklist = () => {
    setCheckedItems(checklistItems.map(() => false));
  };

  const addActualBoard = async () => {
    if (!canAddAtPoint) {
      await addSimpleText(
        canAddAtCursor,
        canAddAtPoint,
        "目前這個設計頁面不支援定位元素，請改用固定尺寸畫布後再試。",
        "start",
      );
      return;
    }

    try {
      await addStickerSafetyBoard();
    } catch (error) {
      await addSimpleText(
        canAddAtCursor,
        canAddAtPoint,
        "加入貼圖安全區底板失敗。\n請先建立 370 × 320 px 的 Canva 畫布，再重新加入。",
        "start",
      );
    }
  };

  return (
    <Rows spacing="2u">
      <BackButton onBack={onBack} />
      <Title size="small">LINE 貼圖製作助手</Title>
      <Text>
        這個工具以你在 Canva 內的貼圖工作流程為主，整合製作流程、貼圖安全區底板、製作準則與 check list。
      </Text>

      <CollapsibleSection
        title="查看製作流程"
        isOpen={openSections.flow}
        onToggle={() => toggleSection("flow")}
      >
        <InfoBox title="LINE 貼圖製作流程">
          {[
            "1. 使用 Canva 去背",
            "2. 新增空白貼圖畫布",
            "3. 加入貼圖安全區底板",
            "4. 複製到 370 × 320 貼圖畫布（Alt + 滑鼠右鍵）",
            "5. 從 nxn 圖中裁切單張貼圖",
            "6. 視需要加入文字或微調構圖",
            "7. 複製下一張貼圖（Ctrl + D）",
            "8. 視需要加入文字或微調構圖",
            "9. 全部貼圖處理完後，刪除安全區底板",
            "10. 新增主要圖片及標籤圖片",
            "11. 匯出透明 PNG",
          ].join("\n")}
        </InfoBox>
      </CollapsibleSection>

      <CollapsibleSection
        title="加入貼圖安全區底板"
        isOpen={openSections.safety}
        onToggle={() => toggleSection("safety")}
      >
        <Rows spacing="1u">
          <FormField
            label="安全區底板類型"
            value={boardType}
            control={(props) => (
              <Select<StickerBoardType>
                {...props}
                stretch
                options={stickerBoardOptions}
                onChange={(value) => setBoardType(value)}
              />
            )}
          />

          <InfoBox title="目前底板規格">
            {[
              `類型：${boardType}`,
              `完整尺寸：${spec.width} × ${spec.height} px`,
              `建議安全邊界：${spec.margin}px`,
              `白色安全區：約 ${safeWidth} × ${safeHeight} px`,
              "",
              "使用方式：",
              "1. 先建立 370 × 320 px 的 Canva 畫布",
              "2. 點擊下方按鈕加入安全區底板",
              "3. 將貼圖內容放在白色安全區內",
              "4. 檢查完成後，刪除安全區底板",
              "5. 只保留貼圖本體，再匯出 PNG",
            ].join("\n")}
          </InfoBox>

          <Button
            variant="primary"
            stretch
            disabled={!canAddAtPoint && !canAddAtCursor}
            onClick={addActualBoard}
          >
            加入貼圖圖片安全區底板
          </Button>
        </Rows>
      </CollapsibleSection>

      <CollapsibleSection
        title="製作準則"
        isOpen={openSections.guideline}
        onToggle={() => toggleSection("guideline")}
      >
        <Rows spacing="1u">
          <FormField
            label="製作準則"
            value={guidelineType}
            control={(props) => (
              <Select<GuidelineType>
                {...props}
                stretch
                options={guidelineOptions}
                onChange={(value) => setGuidelineType(value)}
              />
            )}
          />

          <GuidelinePanel guidelineType={guidelineType} />
        </Rows>
      </CollapsibleSection>

      <CollapsibleSection
        title="Check list"
        isOpen={openSections.checklist}
        onToggle={() => toggleSection("checklist")}
      >
        <div
          style={{
            border: "1px solid #e5e5e5",
            borderRadius: 14,
            padding: 12,
            background: "#ffffff",
          }}
        >
          <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 10 }}>
            貼圖製作完成前確認
          </div>

          <div style={{ display: "grid", gap: 10 }}>
            {checklistItems.map((item, index) => (
              <label
                key={item}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  fontSize: 13,
                  lineHeight: 1.5,
                  color: "#333",
                  cursor: "pointer",
                }}
              >
                <input
                  type="checkbox"
                  checked={checkedItems[index]}
                  onChange={() => toggleChecklistItem(index)}
                />
                <span>{item}</span>
              </label>
            ))}
          </div>

          <div style={{ marginTop: 12 }}>
            <Button variant="secondary" stretch onClick={resetChecklist}>
              重設 Check list
            </Button>
          </div>
        </div>
      </CollapsibleSection>
    </Rows>
  );
}

export const App = () => {
  const [activeTool, setActiveTool] = useState<ToolId>("home");

  const isSupported = useFeatureSupport();
  const canAddAtCursor = isSupported(addElementAtCursor);
  const canAddAtPoint = isSupported(addElementAtPoint);

  return (
    <div className={styles.scrollContainer}>
      {activeTool === "home" && <HomePage onOpenTool={setActiveTool} />}

      {activeTool === "stickerAssistant" && (
        <StickerAssistantTool
          onBack={() => setActiveTool("home")}
          canAddAtCursor={canAddAtCursor}
          canAddAtPoint={canAddAtPoint}
        />
      )}    </div>
  );
};
