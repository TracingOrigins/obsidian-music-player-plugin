/**
 * Obsidian 1.16+ 原生界面（Native Interface）适配工具
 *
 * 仅用于 header-nav（.nav-header.music-player）中导航按钮的原生菜单适配：
 * - 桌面端与普通移动端（非原生界面）行为零改动；
 * - 所有特殊逻辑只在 `has-native-chrome` 时生效；
 * - 菜单与事件都从锚点元素取所属的 document，兼容独立文档。
 */

/** 原生菜单项通过所属 document 派发的自定义事件名 */
export const NATIVE_PANEL_EVENT = {
	/** 切换音乐播放器页面，detail 为 NativeNavigateDetail */
	navigate: "music-player:navigate",
	/** 请求重建音乐库（对应 header-nav 的重建按钮） */
	rebuild: "music-player:rebuild",
} as const;

/** React 导航状态，供原生 pane 菜单渲染勾选状态 */
export interface NativePanelUiState {
	tab: "currentDisc" | "library";
	page: "disc" | "lyrics";
}

/** navigate 事件的 detail */
export interface NativeNavigateDetail {
	tab: NativePanelUiState["tab"];
	page?: NativePanelUiState["page"];
}

/** 取元素所属的 document，避免独立 document 下用错全局对象 */
export function getDoc(anchor?: Node | null): Document {
	return anchor?.doc ?? activeDocument;
}

/** 是否启用了原生界面 */
export function hasNativeChrome(anchor?: Node | null): boolean {
	return getDoc(anchor).body?.classList.contains("has-native-chrome") ?? false;
}

/** 在元素所属 document 上派发面板事件，桥接原生菜单与 React 组件 */
export function dispatchPanelEvent(
	anchor: Node | null | undefined,
	name: string,
	detail?: unknown
): void {
	const event =
		detail === undefined
			? new CustomEvent(name)
			: new CustomEvent(name, { detail });
	getDoc(anchor).dispatchEvent(event);
}
