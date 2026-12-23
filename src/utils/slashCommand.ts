import { type ChatInputCommandInteraction, SlashCommandBuilder } from "discord.js";
import type { SnapOptions } from "./twitter-snap.js";

export const snapTheme = [
	{ name: "Ocean Blue", value: "RenderOceanBlueColor" },
	{ name: "Ocean Blue Dark", value: "RenderOceanBlueDarkColor" },
	{ name: "Sunset Garden", value: "RenderSunsetGardenColor" },
	{ name: "Sunset Garden Dark", value: "RenderSunsetGardenDarkColor" },
	{ name: "Dawn Blossom", value: "RenderDawnBlossomColor" },
	{ name: "Dawn Blossom Dark", value: "RenderDawnBlossomDarkColor" },
	{ name: "Fiery Sunset", value: "RenderFierySunsetColor" },
	{ name: "Fiery Sunset Dark", value: "RenderFierySunsetDarkColor" },
	{ name: "Twilight Sky", value: "RenderTwilightSkyColor" },
	{ name: "Twilight Sky Dark", value: "RenderTwilightSkyDarkColor" },
	{ name: "Plain", value: "RenderPlainColor" },
	{ name: "Plain Dark", value: "RenderPlainDarkColor" },
	{ name: "Transparent", value: "RenderTransparent" },
	{ name: "Transparent Dark", value: "RenderTransparentDark" },
	{ name: "Transparent Shadow", value: "RenderTransparentShadow" },
	{ name: "Transparent Shadow Dark", value: "RenderTransparentShadowDark" },
	{ name: "X", value: "RenderXReference" },
	{ name: "X Dark", value: "RenderXReferenceDark" },
	{ name: "Make It A Quote", value: "RenderMakeItAQuote" },
];

const translateLanguage = [
	{ name: "日本語", value: "ja" },
	{ name: "English", value: "en" },
	{ name: "한국어", value: "ko" },
	{ name: "简体中文", value: "zh-cn" },
	{ name: "繁體中文", value: "zh-tw" },
	{ name: "Español", value: "es" },
	{ name: "Français", value: "fr" },
	{ name: "Deutsch", value: "de" },
];

export const snapCommand = new SlashCommandBuilder()
	.setName("snap")
	.setDescription("Snap an image from Twitter or Pixiv")
	.addStringOption((option) => {
		return option.setName("url").setDescription("The URL of the Twitter or Pixiv post").setRequired(true);
	})
	.addStringOption((option) => {
		return option.setName("theme").setDescription("The look of the image").addChoices(snapTheme);
	})
	.addStringOption((option) => {
		return option.setName("translate").setDescription("Translate the post (Twitter only)").addChoices(translateLanguage);
	})
	.addBooleanOption((option) => {
		return option.setName("thread").setDescription("Include the author's thread (Twitter only)");
	});

export const getSnapOptions = ({ options }: ChatInputCommandInteraction): SnapOptions => {
	const theme = options.getString("theme");
	const translate = options.getString("translate");
	return {
		...(theme && { theme }),
		...(translate && { translate }),
		...(options.getBoolean("thread") && { thread: "true" }),
	};
};
