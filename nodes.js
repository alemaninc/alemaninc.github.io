const nodes = [
	{
		name:"alemaninc's homepage",
		link:"https://alemaninc.github.io/",
		outline:"Best website ever",
		description:"<ul><span style=\"color:#dc143c\">"+["Hi","You are here","You are trapped here","I̶n̴f̵i̷n̴i̴t̵e̶","E̸t̸e̶r̵n̷a̸l̸","F̵o̶r̴e̶v̸e̸r̸"].map(x=>"<li style=\"list-style-type:'♅ '\">"+x+".</li>").join("")+"</span><li>This link will just take you back to the start of the animation.</li><li>But if you want to see it again, by all means have a click!</li><li>Only at alemaninc.</li>",
		marker:"highlight"
	},
	{
		name:"Exotic Matter Dimensions",
		link:"https://alemaninc.github.io/Exotic-Matter-Dimensions/",
		outline:"Best game ever",
		description:nodeBulletPointGenerator(["You are an entity in a multiverse of exotic matter.","Make exotic matter.","Spend exotic matter.","Refine exotic matter.","Reset all your progress for a minuscule reward.","<s>Challenge Celestials.</s>","Brag about your progress on our Discord.","Not much else.","Only at alemaninc."]),
		marker:"highlight"
	},
	{
		name:"infOP",
		link:"https://alemaninc.github.io/infOP/",
		outline:"To transcend 1.8×10<sup>308</sup>",
		description:nodeBulletPointGenerator(["So you need to store numbers above 1.8e+308, but don't know how.","With our full gamut of excellently explained functions, you can work with massive numbers without needing to work with <i>any</i> class, <i>any</i> objects or <i>any</i> strings! Only pure <i>numbers</i>.","Only at alemaninc.","We cannot take responsibility for infOP numbers suddenly and inexplicably becoming NaN."])
	},
	{
		name:"BEA Notations",
		link:"https://alemaninc.github.io/BEA-Notations/",
		outline:"Understand what <i>Exotic Matter Dimensions</i> is about",
		description:nodeBulletPointGenerator(["<code style=\"font-family:Courier New\">break_eternity_alemaninc.js</code> supports lots of large number notations in it, ranging from the logical and intuitive to the absolutely useless.","Here you can convert raw numbers to see what they look like in these notations.","Not vice versa because alemaninc doesn't know how to do that.","Oh, and did we mention that it doesn't work at all yet?","Only at alemaninc."])
	},
	{
		name:"The Ultimate Unit Converter",
		link:"https://alemaninc.github.io/Ultimate-Unit-Converter/",
		outline:"One converter to rule them all and in the darkness bind them",
		description:nodeBulletPointGenerator(["Have you ever found yourself needing to convert between megalines and maxwells? Probably not.","But if you ever do, we have the solution.","Convert between all manner of units quickly and accurately with alemaninc's only product without more than 100 bugs.","Hasn't been updated in over "+(new Date().getUTCFullYear()-2022)+" years and probably never will be, but nobody uses this anyways so what's the point?","Only at alemaninc."])
	},
	{
		name:"Zip Points",
		link:"https://alemaninc.github.io/Z-Points/",
		outline:"Bitcoin game gone wrong",
		description:nodeBulletPointGenerator(["There once was a young boy called xhwzwka.","One day, xhwzwka made an incremental game.","But, you can finish it in 5 minutes.","alemaninc, being very virtuous, took it upon himself to make \"Zip Points\" great again.","Only at alemaninc.","If you want to play the original it's <a href=\"https://xhwzwka.github.io/Zip-Points/\" target=\"_blank\">here</a>, by the way."])
	},
	{
		name:"Synergism Calculators",
		link:"https://alemaninc.github.io/Synergism-Calc/",
		outline:"Not related to alemaninc at all",
		description:nodeBulletPointGenerator(["Do you play <i>Synergism</i> by Platonic?","Do you ever find yourself wondering if it's worth your time to enter Challenge 15?","How about which to choose from among Flame, Blaze or Inferno?","What about the best time to buy PL-AT?","Here's an arbitrary assortment of weird calculators and optimizers.","We are genuinely surprised no one else thought of this before us.","Only at alemaninc.","PS: Please don't get addicted to a game requiring this many spreadsheets again."])
	},
/*	{
		name:"TemPastebin",
		link:"https://github.com/alemaninc/Temp/blob/main/index.html",
		outline:"7 lines of code (no, literally)",
		description:nodeBulletPointGenerator(["We all know about Pastebin.","We all know how notoriously unreliable it is.","Why would anyone ever use Pastebin when this is around?","All you need to do is make a copy of the GitHub repository and insert your paste into line 5!","It's just like a temporary Pastebin. A temPastebin, if you like.","Only at alemaninc."])
	}, */
	{
		name:"Browser Cookies",
		link:"https://orteil.dashnet.org/cookieclicker/",
		outline:"alemaninc prefers <code>localStorage</code>.",
		description:nodeBulletPointGenerator(["Click the cookie to get cookies.","Spend your cookies to get more cookies.","Can you reach 1 <i>trevigintillion</i> cookies?<br>(That's 1"+Array(25).join("&nbsp;000")+" for any grade schoolers out there)"]),
		marker:"bootleg"
	},
	{
		name:"Exotic Matter Dimensions ripoff",
		link:"https://ivark.github.io/AntimatterDimensions/",
		outline:"#2 best game ever",
		description:nodeBulletPointGenerator(["You are an entity in a multiverse of antimatter.","Make antimatter.","Spend antimatter.","Crunch antimatter.","Reset all your progress for an actual reward.","Actually challenge Celestials.","Brag about your progress on not only <i>their</i> Discord, but <i>our</i> one too.","Lots more.","Only at Hevipelle's."]),
		marker:"bootleg"
	},
	{
		name:"Synergism",
		link:"https://synergism.cc/",
		outline:"Cursed be ye who try to optimize this",
		description:nodeBulletPointGenerator(["Did we say <i>Synergism</i>?","We meant to say <i>Spreadsheet</i>.","No, for real, you can't play this without one.","If you've got our one, though, by all means jump down the rabbit hole!","If you've got anyone else's you're missing out."]),
		marker:"bootleg"
	},
	{
		name:"Zip Points",
		link:"https://xhwzwka.github.io/Zip-Points/",
		outline:"Like a turnstile",
		description:nodeBulletPointGenerator(["A very charming and quaint game with many hours of content.", "Only at Xhwz Wka."]),
		marker:"bootleg"
	},
	{
		name:"Memento",
		link:"https://alemaninc.github.io/Memento/",
		outline:"Stay in school forever",
		description:nodeBulletPointGenerator(["Create your own question sets with infinitely many layers of nested questions!", "Generate custom exams from your question sets, and play through them!", "Supports over a dozen useless features no one asked for. Oh, we're adding random numbers to questions and LaTeX soon. I wonder if this will take as long to release as EMD...?", "Only at alemaninc."]),
		marker:"highlight"
	},
	{
		name:"Ordinal Project 01 (UaIT)",
		fullName: "Ordinal Project 01: Unresponsive and Irresponsible Terraforming",
		link:"https://alemaninc.github.io/Ordinal-Project-01/",
		outline:"OMCCDV Touhou??? :0",
		description:nodeBulletPointGenerator(["Today is Annuation! Every year, on this night, the Ministry of Anarchy holds a firework show for the whole Capitol.<br><br>But now is no time for jubilation. Seismographs throughout the city have been acting up all day! The source of the vibrations seems to be the Annuation Mountain, an extinct volcano visible from the Capitol's shoreline.", "Play as Luigin through a lengthy Touhou-style extra stage, shooting down enemies, avoiding bullets and collecting items.", "EMD expies as bosses??? :0", "<span style=\"text-decoration: line-through;\">Only at alemaninc.</span> Credit to ZUN and Tokiko Tatsunagi."]),
		marker:"highlight"
	},
	{
		name:"Cubic Combo Website",
		link:"https://soragaku-m.github.io/cubic-combo-website/",
		outline:"Front page of OMCCDV",
		description:nodeBulletPointGenerator(["<span style=\"color: #0000ff; font-weight: 700;\">Lua error: Lua error 537: Description omitted. Please tell The Opposition about this.</span>", "Only at alemaninc.", "Only at Xhwz Wka.", "Only at Soragaku-M's."]),
		marker:"bootleg"
	},
]
function nodeBulletPointGenerator(arr){return "<ul>"+arr.map(x=>"<li>"+x+"</li>").join("")+"</ul>"}
const markerData = {
	highlight: {
		colors: {
			light: "rgb(0, 255, 255)",
			dark: "rgb(0, 51, 51)"
		},
		nodeDesc: "Highlight",
		popupDesc: "This is the best alemaninc could do. How pathetic..."
	},
	bootleg: {
		colors: {
			light: "rgb(255, 0, 0)",
			dark: "rgb(51, 0, 0)"
		},
		nodeDesc:"Not by alemaninc! Be careful.",
		popupDesc:"alemaninc has no control over what goes on on this website, so if you download a virus that is entirely your problem. Sorry!"
	},
	clickable: { // popups don't exist for these
		colors: {
			light: "rgb(153, 102, 0)",
			dark: "rgb(31, 20, 0)"
		},
		nodeDesc:"Try clicking this!"
	}
}