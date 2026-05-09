import {
  Button,
  FormField,
  Rows,
  Select,
  Text,
  TextInput,
  Title,
} from "@canva/app-ui-kit";
import {
  addElementAtCursor,
  addElementAtPoint,
} from "@canva/design";
import { useFeatureSupport } from "@canva/app-hooks";
import { useMemo, useState } from "react";
import * as styles from "styles/components.css";

type ToolId = "home" | "stickerPreview" | "textTemplate" | "proposalHelper";

type ChatSide = "left" | "right";
type ChatScene = "日常聊天" | "工作回覆" | "親子對話" | "創作者日常";
type TextStyle = "觀點主標" | "金句框" | "說明文字" | "步驟標籤" | "CTA提醒";
type ProposalItem = "logo" | "lineQr" | "contact" | "footer" | "serviceTags" | "coverBlock";

const chatSideOptions: { value: ChatSide; label: string }[] = [
  { value: "left", label: "左側訊息" },
  { value: "right", label: "右側訊息" },
];

const chatSceneOptions: { value: ChatScene; label: ChatScene }[] = [
  { value: "日常聊天", label: "日常聊天" },
  { value: "工作回覆", label: "工作回覆" },
  { value: "親子對話", label: "親子對話" },
  { value: "創作者日常", label: "創作者日常" },
];

const textStyleOptions: { value: TextStyle; label: TextStyle }[] = [
  { value: "觀點主標", label: "觀點主標" },
  { value: "金句框", label: "金句框" },
  { value: "說明文字", label: "說明文字" },
  { value: "步驟標籤", label: "步驟標籤" },
  { value: "CTA提醒", label: "CTA提醒" },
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
    <div style={{
      border: "1px solid #e7e2d8",
      borderRadius: 16,
      padding: 14,
      background: "#fffaf2",
      boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
    }}>
      <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 6 }}>
        {title}
      </div>
      <div style={{ fontSize: 13, lineHeight: 1.55, marginBottom: 12, color: "#555" }}>
        {description}
      </div>
      <Button variant="primary" stretch onClick={onClick}>
        {buttonText}
      </Button>
    </div>
  );
}

function PreviewBox({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div style={{
      border: "1px solid #e5e5e5",
      borderRadius: 14,
      padding: 12,
      background: "#ffffff",
    }}>
      <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 8 }}>
        {title}
      </div>
      <div style={{
        fontSize: 13,
        lineHeight: 1.6,
        color: "#333",
        whiteSpace: "pre-wrap",
      }}>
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
      <div style={{
        borderRadius: 18,
        padding: 16,
        background: "linear-gradient(135deg, #fff4df 0%, #f5efe5 100%)",
        border: "1px solid #eadfce",
      }}>
        <Title size="small">小步 Helper</Title>
        <Text>
          把小步常用的 Canva 工作流程做成工具箱。先從貼圖預覽、文字套版、提案常用素材開始。
        </Text>
      </div>

      <AppPanelCard
        title="LINE 貼圖預覽工具"
        description="模擬貼圖放進 LINE 聊天室的樣子，適合做貼圖宣傳圖、教學畫面與社群素材。"
        buttonText="開啟貼圖預覽"
        onClick={() => onOpenTool("stickerPreview")}
      />

      <AppPanelCard
        title="貼文文字套版工具"
        description="輸入一段文字，依照固定格式套成主標、金句框、說明文字、CTA 等版型。"
        buttonText="開啟文字套版"
        onClick={() => onOpenTool("textTemplate")}
      />

      <AppPanelCard
        title="提案小幫手"
        description="快速加入提案常用元素，例如 Logo 佔位、LINE QR Code 佔位、聯絡資訊與服務標籤。"
        buttonText="開啟提案工具"
        onClick={() => onOpenTool("proposalHelper")}
      />

      <div style={{
        padding: 12,
        borderRadius: 12,
        background: "#f7f7f7",
        fontSize: 13,
        lineHeight: 1.55,
        color: "#555",
      }}>
        目前是 1.0 原型版：先把三個工具流程跑通。Logo 與 QR Code 之後可以再改成真正圖片素材。
      </div>
    </Rows>
  );
}

function addTextBlock(
  addElement: typeof addElementAtCursor | typeof addElementAtPoint | undefined,
  text: string,
  align: "start" | "center" = "start",
) {
  if (!addElement) return;

  return addElement({
    type: "text",
    text,
    children: [text],
    color: "#111111",
    fontWeight: "bold",
    textAlign: align,
  });
}

function StickerPreviewTool({
  onBack,
  addElement,
}: {
  onBack: () => void;
  addElement: typeof addElementAtCursor | typeof addElementAtPoint | undefined;
}) {
  const [stickerText, setStickerText] = useState("收到");
  const [chatSide, setChatSide] = useState<ChatSide>("right");
  const [scene, setScene] = useState<ChatScene>("日常聊天");
  const [friendName, setFriendName] = useState("朋友");
  const [messageText, setMessageText] = useState("好，那我晚點再跟你說");

  const previewText = useMemo(() => {
    const sideLabel = chatSide === "left" ? "左側訊息" : "右側訊息";
    const bubble = chatSide === "left" ? "◀" : "▶";

    return [
      "LINE 貼圖預覽",
      `情境：${scene}`,
      `角色：${friendName}`,
      "",
      "┌────────────────────┐",
      "│        LINE Chat    │",
      "├────────────────────┤",
      `│ ${friendName}：${messageText}`,
      "│",
      `│ ${bubble} 貼圖預覽`,
      `│    [ 貼圖圖片位置 ]`,
      `│    ${stickerText}`,
      "│",
      `│ 顯示方向：${sideLabel}`,
      "└────────────────────┘",
    ].join("\n");
  }, [chatSide, friendName, messageText, scene, stickerText]);

  const addPreviewToCanva = async () => {
    await addTextBlock(addElement, previewText, "start");
  };

  return (
    <Rows spacing="2u">
      <BackButton onBack={onBack} />
      <Title size="small">LINE 貼圖預覽工具</Title>
      <Text>
        這個工具用來模擬貼圖放進 LINE 聊天室的樣子。第一版先用文字框做聊天預覽，之後可再加入貼圖圖片上傳功能。
      </Text>

      <FormField
        label="貼圖文字"
        value={stickerText}
        control={(props) => (
          <TextInput
            {...props}
            onChange={(value) => setStickerText(value)}
          />
        )}
      />

      <FormField
        label="對話名稱"
        value={friendName}
        control={(props) => (
          <TextInput
            {...props}
            onChange={(value) => setFriendName(value)}
          />
        )}
      />

      <FormField
        label="對話內容"
        value={messageText}
        control={(props) => (
          <TextInput
            {...props}
            onChange={(value) => setMessageText(value)}
          />
        )}
      />

      <FormField
        label="聊天方向"
        value={chatSide}
        control={(props) => (
          <Select<ChatSide>
            {...props}
            stretch
            options={chatSideOptions}
            onChange={(value) => setChatSide(value)}
          />
        )}
      />

      <FormField
        label="對話情境"
        value={scene}
        control={(props) => (
          <Select<ChatScene>
            {...props}
            stretch
            options={chatSceneOptions}
            onChange={(value) => setScene(value)}
          />
        )}
      />

      <PreviewBox title="預覽內容">
        {previewText}
      </PreviewBox>

      <Button
        variant="primary"
        stretch
        disabled={!addElement}
        onClick={addPreviewToCanva}
      >
        加入 LINE 預覽到 Canva
      </Button>

      {!addElement && (
        <Text tone="critical">
          目前這個設計類型不支援加入文字，請換一個 Canva 設計版型後再試。
        </Text>
      )}
    </Rows>
  );
}

function TextTemplateTool({
  onBack,
  addElement,
}: {
  onBack: () => void;
  addElement: typeof addElementAtCursor | typeof addElementAtPoint | undefined;
}) {
  const [content, setContent] = useState("方向錯了，走再快都沒用。");
  const [style, setStyle] = useState<TextStyle>("金句框");

  const templateText = useMemo(() => {
    switch (style) {
      case "觀點主標":
        return [
          "【觀點主標】",
          "",
          content,
          "",
          "小步提醒：",
          "這段文字適合放在貼文封面或圖片主視覺上。",
        ].join("\n");

      case "金句框":
        return [
          "╭──────────────╮",
          "  今日小步金句",
          "",
          `  ${content}`,
          "",
          "╰──────────────╯",
        ].join("\n");

      case "說明文字":
        return [
          "【補充說明】",
          content,
          "",
          "這段適合放在圖片下方，作為重點補充或教學說明。",
        ].join("\n");

      case "步驟標籤":
        return [
          "STEP 01",
          content,
          "",
          "適合用在教學截圖、流程圖或步驟說明。",
        ].join("\n");

      case "CTA提醒":
        return [
          "如果這段內容對你有幫助，",
          content,
          "",
          "歡迎收藏起來，之後需要時再回來看。",
        ].join("\n");

      default:
        return content;
    }
  }, [content, style]);

  const addTemplateToCanva = async () => {
    const align = style === "金句框" || style === "觀點主標" ? "center" : "start";
    await addTextBlock(addElement, templateText, align);
  };

  return (
    <Rows spacing="2u">
      <BackButton onBack={onBack} />
      <Title size="small">貼文文字套版工具</Title>
      <Text>
        輸入一段文字，再選擇常用樣式。第一版先用文字格式做出固定版型，之後可再加上真正的底色、框線與固定位置。
      </Text>

      <FormField
        label="要放到 Canva 的文字"
        value={content}
        control={(props) => (
          <TextInput
            {...props}
            onChange={(value) => setContent(value)}
          />
        )}
      />

      <FormField
        label="文字樣式"
        value={style}
        control={(props) => (
          <Select<TextStyle>
            {...props}
            stretch
            options={textStyleOptions}
            onChange={(value) => setStyle(value)}
          />
        )}
      />

      <PreviewBox title="套版預覽">
        {templateText}
      </PreviewBox>

      <Button
        variant="primary"
        stretch
        disabled={!addElement}
        onClick={addTemplateToCanva}
      >
        加入套版文字到 Canva
      </Button>

      {!addElement && (
        <Text tone="critical">
          目前這個設計類型不支援加入文字，請換一個 Canva 設計版型後再試。
        </Text>
      )}
    </Rows>
  );
}

function ProposalButton({
  title,
  description,
  onClick,
}: {
  title: string;
  description: string;
  onClick: () => void;
}) {
  return (
    <div style={{
      border: "1px solid #e5e5e5",
      borderRadius: 12,
      padding: 12,
      background: "#ffffff",
    }}>
      <div style={{ fontWeight: 700, marginBottom: 6 }}>
        {title}
      </div>
      <div style={{ fontSize: 13, lineHeight: 1.55, color: "#555", marginBottom: 10 }}>
        {description}
      </div>
      <Button variant="secondary" stretch onClick={onClick}>
        加入 Canva
      </Button>
    </div>
  );
}

function ProposalHelperTool({
  onBack,
  addElement,
}: {
  onBack: () => void;
  addElement: typeof addElementAtCursor | typeof addElementAtPoint | undefined;
}) {
  const [clientName, setClientName] = useState("客戶名稱");
  const [proposalTitle, setProposalTitle] = useState("專案提案書");

  const proposalTextMap: Record<ProposalItem, string> = {
    logo: [
      "【小步學習 LOGO】",
      "",
      "這裡放置小步學習 Logo",
      "Maïa / 小步學習",
    ].join("\n"),

    lineQr: [
      "【LINE QR Code】",
      "",
      "這裡放置 LINE 官方帳號 QR Code",
      "掃描加入小步學習",
    ].join("\n"),

    contact: [
      "【聯絡資訊】",
      "小步學習 Maïa",
      "平面設計｜影片剪輯｜網站架設｜LINE官方帳號設定",
      "Website：www.inspiredcanvas-m.studio",
    ].join("\n"),

    footer: [
      "小步學習 Maïa",
      "Design｜Video Editing｜Website｜AI Tools",
      "本提案內容僅供專案討論使用",
    ].join("\n"),

    serviceTags: [
      "【服務標籤】",
      "平面設計",
      "影片剪輯",
      "網站架設",
      "LINE官方帳號設定",
      "AI工具應用教學",
    ].join("\n"),

    coverBlock: [
      proposalTitle,
      "",
      `提案對象：${clientName}`,
      "提案單位：小步學習 Maïa",
      "",
      "平面設計｜影片剪輯｜網站架設｜AI工具應用",
    ].join("\n"),
  };

  const addProposalItem = async (item: ProposalItem) => {
    await addTextBlock(addElement, proposalTextMap[item], item === "coverBlock" ? "center" : "start");
  };

  return (
    <Rows spacing="2u">
      <BackButton onBack={onBack} />
      <Title size="small">提案小幫手</Title>
      <Text>
        快速加入提案常用元素。第一版先用文字佔位，等 Logo 與 QR Code 圖檔準備好後，可以再升級成真正圖片按鈕。
      </Text>

      <FormField
        label="客戶名稱"
        value={clientName}
        control={(props) => (
          <TextInput
            {...props}
            onChange={(value) => setClientName(value)}
          />
        )}
      />

      <FormField
        label="提案主題"
        value={proposalTitle}
        control={(props) => (
          <TextInput
            {...props}
            onChange={(value) => setProposalTitle(value)}
          />
        )}
      />

      <ProposalButton
        title="提案封面區塊"
        description="加入提案標題、客戶名稱、小步學習名稱與服務摘要。"
        onClick={() => addProposalItem("coverBlock")}
      />

      <ProposalButton
        title="小步 Logo 佔位"
        description="先加入 Logo 位置提示，之後可改成真正 Logo 圖片。"
        onClick={() => addProposalItem("logo")}
      />

      <ProposalButton
        title="LINE QR Code 佔位"
        description="先加入 QR Code 位置提示，之後可改成真正 QR 圖片。"
        onClick={() => addProposalItem("lineQr")}
      />

      <ProposalButton
        title="聯絡資訊"
        description="加入小步學習的服務項目與網站資訊。"
        onClick={() => addProposalItem("contact")}
      />

      <ProposalButton
        title="提案頁尾"
        description="加入簡潔的提案頁尾與備註文字。"
        onClick={() => addProposalItem("footer")}
      />

      <ProposalButton
        title="服務標籤"
        description="加入小步學習常用服務項目清單。"
        onClick={() => addProposalItem("serviceTags")}
      />

      {!addElement && (
        <Text tone="critical">
          目前這個設計類型不支援加入文字，請換一個 Canva 設計版型後再試。
        </Text>
      )}
    </Rows>
  );
}

export const App = () => {
  const [activeTool, setActiveTool] = useState<ToolId>("home");

  const isSupported = useFeatureSupport();
  const addElement = [addElementAtPoint, addElementAtCursor].find((fn) =>
    isSupported(fn),
  );

  return (
    <div className={styles.scrollContainer}>
      {activeTool === "home" && (
        <HomePage onOpenTool={setActiveTool} />
      )}

      {activeTool === "stickerPreview" && (
        <StickerPreviewTool
          onBack={() => setActiveTool("home")}
          addElement={addElement}
        />
      )}

      {activeTool === "textTemplate" && (
        <TextTemplateTool
          onBack={() => setActiveTool("home")}
          addElement={addElement}
        />
      )}

      {activeTool === "proposalHelper" && (
        <ProposalHelperTool
          onBack={() => setActiveTool("home")}
          addElement={addElement}
        />
      )}
    </div>
  );
};
