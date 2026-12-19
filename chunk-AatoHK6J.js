import{C as Z$1,Ci as Es,Ea as Zm,Ho as zw,Li as JC,Oo as wT,Pi as Il,Qa as hC,S as He,Sa as Yb,Ta as Zb,Ti as FT,Vi as Km,_ as Ht,ct as Mn$1,en as Fn,fo as nT,jo as wm,ka as _l,lt as _t,mi as Cm,ni as AS,nn as Mn,or as st,pa as VT,pr as z9,un as en,vo as qb,x as ys,ya as Xm,zi as KC,zo as zT}from"./main-BIGX6W4C.js";import{s as ta}from"./chunk-DV03ltvA.js";import{n as ya}from"./chunk-CPhDSWpV.js";import{i as q$1}from"./chunk-Bl4Y02cf.js";var H=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵcmp=zw({type:i,selectors:[[`reversedkeys-doc`]],decls:36,vars:0,template:function(n,r){n&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,` Following keys are reserved in the preset scheme and cannot be used as a token name; `),Es(3,`i`),FT(4,`primitive`),Il(),FT(5,`, `),Es(6,`i`),FT(7,`semantic`),Il(),FT(8,`, `),Es(9,`i`),FT(10,`components`),Il(),FT(11,`, `),Es(12,`i`),FT(13,`directives`),Il(),FT(14,`, `),Es(15,`i`),FT(16,`colorscheme`),Il(),FT(17,`, `),Es(18,`i`),FT(19,`light`),Il(),FT(20,`, `),Es(21,`i`),FT(22,`dark`),Il(),FT(23,`, `),Es(24,`i`),FT(25,`common`),Il(),FT(26,`, `),Es(27,`i`),FT(28,`root`),Il(),FT(29,`, `),Es(30,`i`),FT(31,`states`),Il(),FT(32,` and `),Es(33,`i`),FT(34,`extend`),Il(),FT(35,`. `),Il()())},dependencies:[q$1],encapsulation:2})}return i})();var O=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵcmp=zw({type:i,selectors:[[`architecture-doc`]],decls:70,vars:0,consts:[[`alt`,`Architecture`,`src`,`https://primefaces.org/cdn/primevue/images/primevue-v4-styled-architecture.png`,1,`w-full`,`mb-4`],[1,`mb-0`]],template:function(n,r){n&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,` PrimeNG is a design agnostic library so unlike some other UI libraries it does not enforce a certain styling such as material design. Styling is decoupled from the components using the themes instead. A theme consists of two parts; `),Es(3,`i`),FT(4,`base`),Il(),FT(5,` and `),Es(6,`i`),FT(7,`preset`),Il(),FT(8,`. The base is the style rules with CSS variables as placeholders whereas the preset is a set of design tokens to feed a base by mapping the tokens to CSS variables. A base may be configured with a preset; currently Aura is the built-in preset. `),Il(),wm(9,`img`,0),Es(10,`p`),FT(11,`The core of the styled mode architecture is based on a concept named `),Es(12,`i`),FT(13,`design token`),Il(),FT(14,`, a preset defines the token configuration in 3 tiers; `),Es(15,`i`),FT(16,`primitive`),Il(),FT(17,`, `),Es(18,`i`),FT(19,`semantic`),Il(),FT(20,` and `),Es(21,`i`),FT(22,`component`),Il(),FT(23,`.`),Il(),Es(24,`h3`),FT(25,`Primitive Tokens`),Il(),Es(26,`p`),FT(27,` Primitive tokens have no context, a color palette is a good example for a primitive token such as `),Es(28,`i`),FT(29,`blue-50`),Il(),FT(30,` to `),Es(31,`i`),FT(32,`blue-900`),Il(),FT(33,`. A token named `),Es(34,`i`),FT(35,`blue-500`),Il(),FT(36,` may be used as the primary color, the background of a message however on its own, the name of the token does not indicate context. Usually they are utilized by the semantic tokens. `),Il(),Es(37,`h3`),FT(38,`Semantic Tokens`),Il(),Es(39,`p`),FT(40,` Semantic tokens define content and their names indicate where they are utilized, a well known example of a semantic token is the `),Es(41,`i`),FT(42,`primary.color`),Il(),FT(43,`. Semantic tokens map to primitive tokens or other semantic tokens. The `),Es(44,`i`),FT(45,`colorScheme`),Il(),FT(46,` token group is a special variable to define tokens based on the color scheme active in the application, this allows defining different tokens based on the color scheme like dark mode. `),Il(),Es(47,`h3`),FT(48,`Component Tokens`),Il(),Es(49,`p`),FT(50,` Component tokens are isolated tokens per component such as `),Es(51,`i`),FT(52,`inputtext.background`),Il(),FT(53,` or `),Es(54,`i`),FT(55,`button.color`),Il(),FT(56,` that map to the semantic tokens. As an example, `),Es(57,`i`),FT(58,`button.background`),Il(),FT(59,` component token maps to the `),Es(60,`i`),FT(61,`primary.color`),Il(),FT(62,` semantic token which maps to the `),Es(63,`i`),FT(64,`green.500`),Il(),FT(65,` primitive token. `),Il(),Es(66,`h3`),FT(67,`Best Practices`),Il(),Es(68,`p`,1),FT(69,` Use primitive tokens when defining the core color palette and semantic tokens to specify the common design elements such as focus ring, primary colors and surfaces. Components tokens should only be used when customizing a specific component. By defining your own design tokens as a custom preset, you'll be able to define your own style without touching CSS. Overriding the PrimeNG components using style classes is not a best practice and should be the last resort, design tokens are the suggested approach. `),Il()())},dependencies:[q$1],encapsulation:2})}return i})();function Ce(i,E){if(i&1&&(Es(0,`div`,6),wm(1,`div`,7),Es(2,`span`,8),FT(3),Il()()),i&2){let d=E.$implicit,n=nT().$implicit;hC(),wT(`background-color: var(--p-`+n+`-`+d+`)`),hC(2),Zm(d)}}function Te(i,E){if(i&1&&(Es(0,`li`,3)(1,`span`,4),FT(2),Il(),Es(3,`div`,5),Zb(4,Ce,4,3,`div`,6,qb),Il()()),i&2){let d=E.$implicit,n=nT();hC(2),Zm(d),hC(2),Yb(n.shades)}}var $=(()=>{class i{shades=[50,100,200,300,400,500,600,700,800,900,950];colors=[`emerald`,`green`,`lime`,`red`,`orange`,`amber`,`yellow`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`];code={typescript:`// With CSS
var(--ark-blue-500)

// With JS
$dt('blue.500').value`};static ɵfac=function(n){return new(n||i)};static ɵcmp=zw({type:i,selectors:[[`colors-doc`]],decls:14,vars:2,consts:[[3,`code`,`hideToggleCode`],[1,`card`,`mt-4`],[1,`p-0`,`m-0`,`list-none`,`flex`,`sm:flex-col`,`gap-4`,`flex-wrap`,`sm:flex-nowrap`],[1,`flex-auto`,2,`min-width`,`6rem`],[1,`font-medium`,`capitalize`,`block`,`mb-2`,`text-center`,`sm:text-left`],[1,`flex`,`gap-4`,`flex-auto`,`flex-col`,`sm:flex-row`],[1,`flex`,`flex-col`,`items-center`,`gap-1`,`flex-1`],[1,`rounded`,`h-8`,`w-full`],[1,`text-sm`,`text-surface-500`,`dark:text-surface-400`,`font-medium`]],template:function(n,r){n&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`Color palette of a preset is defined by the `),Es(3,`i`),FT(4,`primitive`),Il(),FT(5,` design token group. You can access colors using CSS variables or the `),Es(6,`i`),FT(7,`$dt`),Il(),FT(8,` utility.`),Il(),wm(9,`app-code`,0),Es(10,`div`,1)(11,`ul`,2),Zb(12,Te,6,1,`li`,3,qb),Il()()()),n&2&&(hC(9),Cm(`code`,r.code)(`hideToggleCode`,!0),hC(3),Yb(r.colors))},dependencies:[AS,ya,q$1],encapsulation:2})}return i})();var j=(()=>{class i{code1={typescript:`import { bootstrapApplication } from '@angular/platform-browser';
import { ArkTheme, definePreset, provideArkNG } from 'ark-ng/config';
import { AppComponent } from './app/app.component';

const MyPreset = definePreset(ArkTheme, {
    semantic: {
        colorScheme: {
            light: {
                //...
            },
            dark: {
                //...
            }
        }
    }
});

bootstrapApplication(AppComponent, {
    providers: [
        provideArkNG({
            theme: {
                preset: MyPreset
            }
        })
    ]
});`};code2={typescript:`/* Fails as Aura defines highlight tokens in colorScheme */
const MyPreset = definePreset(ArkTheme, {
    semantic: {
        highlight: {
            background: '{primary.50}',
            color: '{primary.700}',
        }
    }
});`};code3={typescript:`/* Works because highlight tokens are defined under colorScheme */
const MyPreset = definePreset(ArkTheme, {
    semantic: {
        colorScheme: {
            light: {
                semantic: {
                    highlight: {
                        background: '{primary.50}',
                        color: '{primary.700}',
                    }
                }
            },
            dark: {
                semantic: {
                    highlight: {
                        background: '{primary.200}',
                        color: '{primary.900}',
                    }
                }
            }
        }
    }
});`};static ɵfac=function(n){return new(n||i)};static ɵcmp=zw({type:i,selectors:[[`colorscheme-doc`]],decls:42,vars:12,consts:[[3,`code`,`hideToggleCode`,`importCode`,`hideStackBlitz`],[1,`font-bold`,`my-4`],[1,`leading-normal`,`list-disc`,`list-inside`,`mb-4`],[`href`,`https://github.com/primefaces/primeuix/tree/main/packages/themes/src/presets`,`target`,`_blank`,`rel`,`noopener noreferrer`],[1,`my-4`]],template:function(n,r){n&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`A token can be defined per color scheme using `),Es(3,`i`),FT(4,`light`),Il(),FT(5,` and `),Es(6,`i`),FT(7,`dark`),Il(),FT(8,` properties of the `),Es(9,`i`),FT(10,`colorScheme`),Il(),FT(11,` property. Each token can have specific values based on the current color scheme.`),Il(),wm(12,`app-code`,0),Es(13,`div`,1),FT(14,`Common Pitfall`),Il(),Es(15,`p`),FT(16,` When customizing an existing preset, your token overrides may be ignored if you don't properly account for color scheme variations. If the original preset defines a token using the `),Es(17,`i`),FT(18,`colorScheme`),Il(),FT(19,` property, but your customization only provides a direct value, your override will be ignored because the `),Es(20,`i`),FT(21,`colorScheme`),Il(),FT(22,` property takes precedence over direct values and the system will continue using the preset's scheme-specific values. When customizing tokens that are not defined with `),Es(23,`i`),FT(24,`colorScheme`),Il(),FT(25,` in the original preset, your customizations will be applied successfully regardless of how you structure them; whether direct or under colorScheme. `),Il(),wm(26,`app-code`,0),Es(27,`div`,1),FT(28,`Best Practices`),Il(),Es(29,`ul`,2)(30,`li`),FT(31,`Check how tokens are defined in the preset before customizing from the `),Es(32,`a`,3),FT(33,`source`),Il(),FT(34,`.`),Il(),Es(35,`li`),FT(36,`Always maintain the same structure (direct value or colorScheme) as the original preset.`),Il(),Es(37,`li`),FT(38,`Consider both light and dark mode values when overriding scheme-dependent tokens.`),Il()(),wm(39,`app-code`,0),Es(40,`p`,4),FT(41,`This approach ensures your customizations will be applied correctly regardless of the user's selected color scheme.`),Il()()),n&2&&(hC(12),Cm(`code`,r.code1)(`hideToggleCode`,!0)(`importCode`,!0)(`hideStackBlitz`,!0),hC(14),Cm(`code`,r.code2)(`hideToggleCode`,!0)(`importCode`,!0)(`hideStackBlitz`,!0),hC(13),Cm(`code`,r.code3)(`hideToggleCode`,!0)(`importCode`,!0)(`hideStackBlitz`,!0))},dependencies:[ya,q$1],encapsulation:2})}return i})();var q=(()=>{class i{code={typescript:`const MyPreset = definePreset(ArkTheme, {
    components: {
        card: {
            colorScheme: {
                light: {
                    root: {
                        background: '{surface.0}',
                        color: '{surface.700}'
                    },
                    subtitle: {
                        color: '{surface.500}'
                    }
                },
                dark: {
                    root: {
                        background: '{surface.900}',
                        color: '{surface.0}'
                    },
                    subtitle: {
                        color: '{surface.400}'
                    }
                }
            }
        }
    }
});`};static ɵfac=function(n){return new(n||i)};static ɵcmp=zw({type:i,selectors:[[`component-doc`]],decls:7,vars:2,consts:[[3,`code`,`hideToggleCode`]],template:function(n,r){n&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,` The design tokens of a specific component is defined at `),Es(3,`i`),FT(4,`components`),Il(),FT(5,` layer. Overriding components tokens is not the recommended approach if you are building your own style, building your own preset should be preferred instead. This configuration is global and applies to all card components, in case you need to customize a particular component on a page locally, view the Scoped CSS section for an example. `),Il()(),wm(6,`app-code`,0)),n&2&&(hC(6),Cm(`code`,r.code)(`hideToggleCode`,!0))},dependencies:[ya,q$1],encapsulation:2})}return i})();var Y=(()=>{class i{code1={typescript:`provideArkNG({
    theme: {
        preset: ArkTheme,
        options: {
            darkModeSelector: '.my-app-dark'
        }
    }
})`};code2={html:`<ark-button label="Toggle Dark Mode" (onClick)="toggleDarkMode()"/>`};code3={typescript:`toggleDarkMode() {
    const element = document.querySelector('html');
    element.classList.toggle('my-app-dark');
}`};code4={html:`<html class="my-app-dark">`};code5={typescript:`provideArkNG({
    theme: {
        preset: ArkTheme,
        options: {
            darkModeSelector: false || 'none'
        }
    }
})`};static ɵfac=function(n){return new(n||i)};static ɵcmp=zw({type:i,selectors:[[`darkmode-doc`]],decls:48,vars:10,consts:[[3,`code`,`hideToggleCode`],[1,`mt-4`],[`href`,`https://dev.to/abbeyperini/dark-mode-toggle-and-prefers-color-scheme-4f3m`,`target`,`_blank`,`rel`,`noopener noreferrer`],[1,`mb-4`]],template:function(n,r){n&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,` PrimeNG uses the `),Es(3,`i`),FT(4,`system`),Il(),FT(5,` as the default `),Es(6,`i`),FT(7,`darkModeSelector`),Il(),FT(8,` in theme configuration. If you have a dark mode switch in your application, set the `),Es(9,`i`),FT(10,`darkModeSelector`),Il(),FT(11,` to the selector you utilize such as `),Es(12,`i`),FT(13,`.my-app-dark`),Il(),FT(14,` so that PrimeNG can fit in seamlessly with your color scheme. `),Il(),wm(15,`app-code`,0),Es(16,`p`,1),FT(17,` Following is a very basic example implementation of a dark mode switch, you may extend it further by involving `),Es(18,`i`),FT(19,`prefers-color-scheme`),Il(),FT(20,` to retrieve it from the system initially and use `),Es(21,`i`),FT(22,`localStorage`),Il(),FT(23,` to make it stateful. See this `),Es(24,`a`,2),FT(25,`article`),Il(),FT(26,` for more information. `),Il(),Es(27,`div`,3),wm(28,`app-code`,0),Il(),Es(29,`div`,3),wm(30,`app-code`,0),Il(),Es(31,`p`),FT(32,`In case you prefer to use dark mode all the time, apply the `),Es(33,`i`),FT(34,`darkModeSelector`),Il(),FT(35,` initially and never change it.`),Il(),Es(36,`div`,3),wm(37,`app-code`,0),Il(),Es(38,`p`),FT(39,`It is also possible to disable dark mode completely using `),Es(40,`i`),FT(41,`false`),Il(),FT(42,` or `),Es(43,`i`),FT(44,`none`),Il(),FT(45,` as the value of the selector.`),Il(),Es(46,`div`,3),wm(47,`app-code`,0),Il()()),n&2&&(hC(15),Cm(`code`,r.code1)(`hideToggleCode`,!0),hC(13),Cm(`code`,r.code2)(`hideToggleCode`,!0),hC(2),Cm(`code`,r.code3)(`hideToggleCode`,!0),hC(7),Cm(`code`,r.code4)(`hideToggleCode`,!0),hC(10),Cm(`code`,r.code5)(`hideToggleCode`,!0))},dependencies:[ya,q$1],encapsulation:2})}return i})();var K=(()=>{class i{code1={typescript:`//mypreset.ts
import { ArkTheme, definePreset } from 'ark-ng/config';

const MyPreset = definePreset(ArkTheme, {
    //Your customizations, see the following sections for examples
});

export default MyPreset;`};code2={typescript:`import { ApplicationConfig } from '@angular/core';
import { provideArkNG } from 'ark-ng/config';
import MyPreset from './mypreset';

export const appConfig: ApplicationConfig = {
    providers: [
        provideArkNG({
            theme: {
                preset: MyPreset
            }
        })
    ]
};`};static ɵfac=function(n){return new(n||i)};static ɵcmp=zw({type:i,selectors:[[`definepreset-doc`]],decls:8,vars:4,consts:[[1,`block`,`mb-4`,3,`code`,`hideToggleCode`],[3,`code`,`hideToggleCode`]],template:function(n,r){n&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`The `),Es(3,`i`),FT(4,`definePreset`),Il(),FT(5,` utility is used to customize an existing preset during the PrimeNG setup. The first parameter is the preset to customize and the second is the design tokens to override.`),Il()(),wm(6,`app-code`,0)(7,`app-code`,1)),n&2&&(hC(6),Cm(`code`,r.code1)(`hideToggleCode`,!0),hC(),Cm(`code`,r.code2)(`hideToggleCode`,!0))},dependencies:[ya,q$1],encapsulation:2})}return i})();var J=(()=>{class i{code1={typescript:`import { $dt } from 'ark-ng/config';`};code2={typescript:`const duration = $dt('transition.duration');
/*
    duration: {
        name: '--transition-duration',
        variable: 'var(--ark-transition-duration)',
        value: '0.2s'
    }
*/

const primaryColor = $dt('primary.color');
/*
    primaryColor: {
        name: '--primary-color',
        variable: 'var(--ark-primary-color)',
        value: {
        light: {
            value: '#10b981',
            paths: {
                name: 'semantic.primary.color',
                binding: {
                    name: 'primitive.emerald.500'
                }
            }
        },
        dark: {
            value: '#34d399',
            paths: {
                name: 'semantic.primary.color',
                binding: {
                    name: 'primitive.emerald.400'
                }
            }
        }
    }
}
*/`};static ɵfac=function(n){return new(n||i)};static ɵcmp=zw({type:i,selectors:[[`dt-doc`]],decls:8,vars:4,consts:[[1,`block`,`mb-4`,3,`code`,`hideToggleCode`],[3,`code`,`hideToggleCode`]],template:function(n,r){n&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`The `),Es(3,`i`),FT(4,`$dt`),Il(),FT(5,` function returns the information about a token like the full path and value. This would be useful if you need to access tokens programmatically.`),Il()(),wm(6,`app-code`,0)(7,`app-code`,1)),n&2&&(hC(6),Cm(`code`,r.code1)(`hideToggleCode`,!0),hC(),Cm(`code`,r.code2)(`hideToggleCode`,!0))},dependencies:[ya,q$1],encapsulation:2})}return i})();var Q=(()=>{class i{code={typescript:`const MyPreset = definePreset(ArkTheme, {
    components: {
        // custom button tokens and additional style
        button: {
            extend: {
                accent: {
                    color: '#f59e0b',
                    inverseColor: '#ffffff'
                }
            }
            css: ({ dt }) => \`
.ark-button-accent {
    background: \${dt('button.accent.color')};
    color: \${dt('button.accent.inverse.color')};
    transition-duration: \${dt('my.transition.fast')};
}
\`
        }
    },
    // common tokens and styles
    extend: {
        my: {
            transition: {
                slow: '0.75s'
                normal: '0.5s'
                fast: '0.25s'
            },
            imageDisplay: 'block'
        }
    },
    css: ({ dt }) => \`
        /* Global CSS */
        img {
            display: \${dt('my.image.display')};
        }
    \`
});`};static ɵfac=function(n){return new(n||i)};static ɵcmp=zw({type:i,selectors:[[`extend-doc`]],decls:15,vars:2,consts:[[3,`code`,`hideToggleCode`]],template:function(n,r){n&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,` The theming system can be extended by adding custom design tokens and additional styles. This feature provides a high degree of customization, allowing you to adjust styles according to your needs, as you are not limited to the default tokens. `),Il(),Es(3,`p`),FT(4,`The example preset configuration adds a new `),Es(5,`i`),FT(6,`accent`),Il(),FT(7,` button with custom `),Es(8,`i`),FT(9,`button.accent.color`),Il(),FT(10,` and `),Es(11,`i`),FT(12,`button.accent.inverse.color`),Il(),FT(13,` tokens. It is also possible to add tokens globally to share them within the components.`),Il()(),wm(14,`app-code`,0)),n&2&&(hC(14),Cm(`code`,r.code)(`hideToggleCode`,!0))},dependencies:[ya,q$1],encapsulation:2})}return i})();var X=(()=>{class i{code={typescript:`const MyPreset = definePreset(ArkTheme, {
    semantic: {
        focusRing: {
            width: '2px',
            style: 'dashed',
            color: '{primary.color}',
            offset: '1px'
        }
    }
});`};static ɵfac=function(n){return new(n||i)};static ɵcmp=zw({type:i,selectors:[[`focusring-doc`]],decls:4,vars:2,consts:[[3,`code`,`hideToggleCode`]],template:function(n,r){n&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`Focus ring defines the outline width, style, color and offset. Let's use a thicker ring with the primary color for the outline.`),Il()(),wm(3,`app-code`,0)),n&2&&(hC(3),Cm(`code`,r.code)(`hideToggleCode`,!0))},dependencies:[ya,q$1],encapsulation:2})}return i})();var Z=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵcmp=zw({type:i,selectors:[[`font-doc`]],decls:3,vars:0,template:function(n,r){n&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`There is no design for fonts as UI components inherit their font settings from the application.`),Il()())},dependencies:[q$1],encapsulation:2})}return i})();var ee=(()=>{class i{code={typescript:`const MyPreset = definePreset(ArkTheme, {
    semantic: {
        colorScheme: {
            light: {
                formField: {
                    hoverBorderColor: '{primary.color}'
                }
            },
            dark: {
                formField: {
                    hoverBorderColor: '{primary.color}'
                }
            }
        }
    }
});`};static ɵfac=function(n){return new(n||i)};static ɵcmp=zw({type:i,selectors:[[`forms-doc`]],decls:13,vars:2,consts:[[3,`code`,`hideToggleCode`]],template:function(n,r){n&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,` The design tokens of the form input components are derived from the `),Es(3,`i`),FT(4,`form.field`),Il(),FT(5,` token group. This customization example changes border color to primary on hover. Any component that depends on this semantic token such as `),Es(6,`i`),FT(7,`dropdown.hover.border.color`),Il(),FT(8,` and `),Es(9,`i`),FT(10,`textarea.hover.border.color`),Il(),FT(11,` would receive the change. `),Il()(),wm(12,`app-code`,0)),n&2&&(hC(12),Cm(`code`,r.code)(`hideToggleCode`,!0))},dependencies:[ya,q$1],encapsulation:2})}return i})();var te=(()=>{class i{code={typescript:`const Noir = definePreset(ArkTheme, {
    semantic: {
        primary: {
            50: '{zinc.50}',
            100: '{zinc.100}',
            200: '{zinc.200}',
            300: '{zinc.300}',
            400: '{zinc.400}',
            500: '{zinc.500}',
            600: '{zinc.600}',
            700: '{zinc.700}',
            800: '{zinc.800}',
            900: '{zinc.900}',
            950: '{zinc.950}'
        },
        colorScheme: {
            light: {
                primary: {
                    color: '{zinc.950}',
                    inverseColor: '#ffffff',
                    hoverColor: '{zinc.900}',
                    activeColor: '{zinc.800}'
                },
                highlight: {
                    background: '{zinc.950}',
                    focusBackground: '{zinc.700}',
                    color: '#ffffff',
                    focusColor: '#ffffff'
                }
            },
            dark: {
                primary: {
                    color: '{zinc.50}',
                    inverseColor: '{zinc.950}',
                    hoverColor: '{zinc.100}',
                    activeColor: '{zinc.200}'
                },
                highlight: {
                    background: 'rgba(250, 250, 250, .16)',
                    focusBackground: 'rgba(250, 250, 250, .24)',
                    color: 'rgba(255,255,255,.87)',
                    focusColor: 'rgba(255,255,255,.87)'
                }
            }
        }
    }
});`};static ɵfac=function(n){return new(n||i)};static ɵcmp=zw({type:i,selectors:[[`noir-doc`]],decls:10,vars:2,consts:[[3,`code`,`hideToggleCode`]],template:function(n,r){n&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,` The `),Es(3,`i`),FT(4,`noir`),Il(),FT(5,` mode is the nickname of a variant that uses surface tones as the primary and requires and additional `),Es(6,`i`),FT(7,`colorScheme`),Il(),FT(8,` configuration to implement. A sample preset configuration with black and white variants as the primary color; `),Il()(),wm(9,`app-code`,0)),n&2&&(hC(9),Cm(`code`,r.code)(`hideToggleCode`,!0))},dependencies:[ya,q$1],encapsulation:2})}return i})();var oe=(()=>{class i{code1={typescript:`options: {
    prefix: 'my'
}`};code2={typescript:`options: {
    darkModeSelector: '.my-app-dark'
}`};code3={typescript:`options: {
    cssLayer: {
        name: 'ark-ng',
        order: 'app-styles, primeng, another-css-library'
    }
}`};static ɵfac=function(n){return new(n||i)};static ɵcmp=zw({type:i,selectors:[[`options-doc`]],decls:45,vars:7,consts:[[3,`code`,`hideToggleCode`],[`href`,`https://developer.mozilla.org/en-US/docs/Web/CSS/@layer`,`target`,`_blank`,`rel`,`noopener noreferrer`]],template:function(n,r){n&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`The `),Es(3,`i`),FT(4,`options`),Il(),FT(5,` property defines the how the CSS would be generated from the design tokens of the preset.`),Il(),Es(6,`h4`),FT(7,`prefix`),Il(),Es(8,`p`),FT(9,`The prefix of the CSS variables, defaults to `),Es(10,`i`),FT(11,`p`),Il(),FT(12,`. For instance, the `),Es(13,`i`),FT(14,`primary.color`),Il(),FT(15,` design token would be `),Es(16,`i`),FT(17,`var(--ark-primary-color)`),Il(),FT(18,`.`),Il(),wm(19,`app-code`,0),Es(20,`h4`),FT(21,`darkModeSelector`),Il(),Es(22,`p`),FT(23,` The CSS rule to encapsulate the CSS variables of the dark mode, the default is the `),Es(24,`i`),FT(25,`system`),Il(),FT(26,` to generate `),Es(27,`i`),FT(28),Il(),FT(29,`. If you need to make the dark mode toggleable based on the user selection define a class selector such as `),Es(30,`i`),FT(31,`.app-dark`),Il(),FT(32,` and toggle this class at the document root. See the dark mode toggle section for an example. `),Il(),wm(33,`app-code`,0),Es(34,`h4`),FT(35,`cssLayer`),Il(),Es(36,`p`),FT(37,` Defines whether the styles should be defined inside a `),Es(38,`a`,1),FT(39,`CSS layer`),Il(),FT(40,` by default or not. A CSS layer would be handy to declare a custom cascade layer for easier customization if necessary. The default is `),Es(41,`i`),FT(42,`false`),Il(),FT(43,`. `),Il(),wm(44,`app-code`,0),Il()),n&2&&(hC(19),Cm(`code`,r.code1)(`hideToggleCode`,!0),hC(9),_l(``,`@`,`media (prefers-color-scheme: dark)`),hC(5),Cm(`code`,r.code2)(`hideToggleCode`,!0),hC(11),Cm(`code`,r.code3)(`hideToggleCode`,!0))},dependencies:[ya,q$1],encapsulation:2})}return i})();var ie=(()=>{class i{code1={typescript:`import { palette } from 'ark-ng/config';`};code2={typescript:`// custom color
const values1 = palette('#10b981');

// copy an existing token set
const primaryColor = palette('{blue}');`};static ɵfac=function(n){return new(n||i)};static ɵcmp=zw({type:i,selectors:[[`palette-doc`]],decls:5,vars:4,consts:[[1,`block`,`mb-4`,3,`code`,`hideToggleCode`],[3,`code`,`hideToggleCode`]],template:function(n,r){n&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`Returns shades and tints of a given color from 50 to 950 as an array.`),Il()(),wm(3,`app-code`,0)(4,`app-code`,1)),n&2&&(hC(3),Cm(`code`,r.code1)(`hideToggleCode`,!0),hC(),Cm(`code`,r.code2)(`hideToggleCode`,!0))},dependencies:[ya,q$1],encapsulation:2})}return i})();var ne=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵcmp=zw({type:i,selectors:[[`presets-doc`]],decls:6,vars:0,consts:[[`href`,`https://github.com/EmanuelCChagas/ark-ng/tree/main/packages/themes/src/presets/aura`,`target`,`_blank`,`rel`,`noopener noreferrer`]],template:function(n,r){n&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,` Aura is the built-in theme preset for ArkNG, demonstrating design-agnostic theming with design tokens. Visit the `),Es(3,`a`,0),FT(4,`source code`),Il(),FT(5,` to learn more about the structure of the preset. You may use it out of the box with modifications or utilize it as a reference in case you need to build your own presets from scratch. `),Il()())},dependencies:[q$1],encapsulation:2})}return i})();var re=(()=>{class i{code={typescript:`const MyPreset = definePreset(ArkTheme, {
    semantic: {
        primary: {
            50: '{indigo.50}',
            100: '{indigo.100}',
            200: '{indigo.200}',
            300: '{indigo.300}',
            400: '{indigo.400}',
            500: '{indigo.500}',
            600: '{indigo.600}',
            700: '{indigo.700}',
            800: '{indigo.800}',
            900: '{indigo.900}',
            950: '{indigo.950}'
        }
    }
});`};static ɵfac=function(n){return new(n||i)};static ɵcmp=zw({type:i,selectors:[[`primary-doc`]],decls:13,vars:2,consts:[[3,`code`,`hideToggleCode`]],template:function(n,r){n&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`The `),Es(3,`i`),FT(4,`primary`),Il(),FT(5,` defines the main color palette, default value maps to the `),Es(6,`i`),FT(7,`emerald`),Il(),FT(8,` primitive token. Let's setup to use `),Es(9,`i`),FT(10,`indigo`),Il(),FT(11,` instead.`),Il()(),wm(12,`app-code`,0)),n&2&&(hC(12),Cm(`code`,r.code)(`hideToggleCode`,!0))},dependencies:[ya,q$1],encapsulation:2})}return i})();var ae=(()=>{class i{code={typescript:`/* Order */
@layer reset, primeng;

/* Reset CSS */
@layer reset {
    button,
    input {
        /* CSS to Reset */
    }
}`};static ɵfac=function(n){return new(n||i)};static ɵcmp=zw({type:i,selectors:[[`reset-doc`]],decls:4,vars:2,consts:[[3,`code`,`hideToggleCode`]],template:function(n,r){n&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,` In case PrimeNG components have visual issues in your application, a Reset CSS may be the culprit. CSS layers would be an efficient solution that involves enabling the PrimeNG layer, wrapping the Reset CSS in another layer and defining the layer order. This way, your Reset CSS does not get in the way of PrimeNG components. `),Il()(),wm(3,`app-code`,0)),n&2&&(hC(3),Cm(`code`,r.code)(`hideToggleCode`,!0))},dependencies:[ya,q$1],encapsulation:2})}return i})();var ce=(()=>{class i{code={typescript:`html {
    font-size: 14px;
}`};static ɵfac=function(n){return new(n||i)};static ɵcmp=zw({type:i,selectors:[[`scale-doc`]],decls:16,vars:2,consts:[[3,`code`,`hideToggleCode`]],template:function(n,r){n&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,` PrimeNG UI component use `),Es(3,`i`),FT(4,`rem`),Il(),FT(5,` units, 1rem equals to the font size of the `),Es(6,`i`),FT(7,`html`),Il(),FT(8,` element which is `),Es(9,`i`),FT(10,`16px`),Il(),FT(11,` by default. Use the root font-size to adjust the size of the components globally. This website uses `),Es(12,`i`),FT(13,`14px`),Il(),FT(14,` as the base so it may differ from your application if your base font size is different. `),Il()(),wm(15,`app-code`,0)),n&2&&(hC(15),Cm(`code`,r.code)(`hideToggleCode`,!0))},dependencies:[ya,q$1],encapsulation:2})}return i})();var de=(()=>{class i{checked1=!0;checked2=!0;amberSwitch={handle:{borderRadius:`4px`},colorScheme:{light:{root:{checkedBackground:`{amber.500}`,checkedHoverBackground:`{amber.600}`,borderRadius:`4px`},handle:{checkedBackground:`{amber.50}`,checkedHoverBackground:`{amber.100}`}},dark:{root:{checkedBackground:`{amber.400}`,checkedHoverBackground:`{amber.300}`,borderRadius:`4px`},handle:{checkedBackground:`{amber.900}`,checkedHoverBackground:`{amber.800}`}}}};code={typescript:`import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ToggleSwitch } from 'ark-ng/toggleswitch';

@Component({
    template: \`
        <ark-toggleswitch [(ngModel)]="checked1"/>
        <ark-toggleswitch [(ngModel)]="checked2" [dt]="amberSwitch"/>
    \`,
    standalone: true,
    imports: [ToggleSwitch, FormsModule]
})
export class AppComponent {

    checked1: boolean = true;

    checked2: boolean = true;

    amberSwitch = {
        handle: {
            borderRadius: '4px'
        },
        colorScheme: {
            light: {
                root: {
                    checkedBackground: '{amber.500}',
                    checkedHoverBackground: '{amber.600}',
                    borderRadius: '4px'
                },
                handle: {
                    checkedBackground: '{amber.50}',
                    checkedHoverBackground: '{amber.100}'
                }
            },
            dark: {
                root: {
                    checkedBackground: '{amber.400}',
                    checkedHoverBackground: '{amber.300}',
                    borderRadius: '4px'
                },
                handle: {
                    checkedBackground: '{amber.900}',
                    checkedHoverBackground: '{amber.800}'
                }
            }
        }
    };
}`};static ɵfac=function(n){return new(n||i)};static ɵcmp=zw({type:i,selectors:[[`scopedtokens-doc`]],decls:15,vars:5,consts:[[1,`card`,`flex`,`gap-2`,`justify-center`,`items-center`],[3,`ngModelChange`,`ngModel`],[3,`ngModelChange`,`ngModel`,`dt`],[3,`code`,`hideToggleCode`]],template:function(n,r){n&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`Design tokens can be scoped to a certain component using the `),Es(3,`i`),FT(4,`dt`),Il(),FT(5,` property. In this example, first switch uses the global tokens whereas second one overrides the global with its own tokens.`),Il(),Es(6,`p`),FT(7,`This approach is recommended over the `),Es(8,`i`),FT(9,`::ng-deep`),Il(),FT(10,` as it offers a cleaner API while avoiding the hassle of CSS rule overrides.`),Il()(),Es(11,`div`,0)(12,`ark-toggleswitch`,1),KC(),Xm(`ngModelChange`,function(u){return VT(r.checked1,u)||(r.checked1=u),u}),Il(),Es(13,`ark-toggleswitch`,2),KC(),Xm(`ngModelChange`,function(u){return VT(r.checked2,u)||(r.checked2=u),u}),Il()(),wm(14,`app-code`,3)),n&2&&(hC(12),Km(`ngModel`,r.checked1),JC(),hC(),Km(`ngModel`,r.checked2),Cm(`dt`,r.amberSwitch),JC(),hC(),Cm(`code`,r.code)(`hideToggleCode`,!0))},dependencies:[Fn,Mn,en,ya,q$1,He,Z$1],encapsulation:2})}return i})();var le=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵcmp=zw({type:i,selectors:[[`specificity-doc`]],decls:17,vars:0,consts:[[`href`,`https://developer.mozilla.org/en-US/docs/Web/CSS/@layer`,1,`doc-link`]],template:function(n,r){n&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,` The `),Es(3,`i`),FT(4,`@layer`),Il(),FT(5,` is a standard CSS feature to define cascade layers for a customizable order of precedence. If you need to become more familiar with layers, visit the documentation at `),Es(6,`a`,0),FT(7,`MDN`),Il(),FT(8,` to begin with. `),Il(),Es(9,`p`),FT(10,` The `),Es(11,`i`),FT(12,`cssLayer`),Il(),FT(13,` is disabled by default, when it is enabled at theme configuration, PrimeNG wraps the built-in style classes under the `),Es(14,`i`),FT(15,`primeng`),Il(),FT(16,` cascade layer to make the library styles easy to override. CSS in your app without a layer has the highest CSS specificity, so you'll be able to override styles regardless of the location or how strong a class is written. `),Il()())},dependencies:[q$1],encapsulation:2})}return i})();var pe=(()=>{class i{code={typescript:`
const MyPreset = definePreset(ArkTheme, {
    semantic: {
        colorScheme: {
            light: {
                surface: {
                    0: '#ffffff',
                    50: '{zinc.50}',
                    100: '{zinc.100}',
                    200: '{zinc.200}',
                    300: '{zinc.300}',
                    400: '{zinc.400}',
                    500: '{zinc.500}',
                    600: '{zinc.600}',
                    700: '{zinc.700}',
                    800: '{zinc.800}',
                    900: '{zinc.900}',
                    950: '{zinc.950}'
                }
            },
            dark: {
                surface: {
                    0: '#ffffff',
                    50: '{slate.50}',
                    100: '{slate.100}',
                    200: '{slate.200}',
                    300: '{slate.300}',
                    400: '{slate.400}',
                    500: '{slate.500}',
                    600: '{slate.600}',
                    700: '{slate.700}',
                    800: '{slate.800}',
                    900: '{slate.900}',
                    950: '{slate.950}'
                }
            }
        }
    }
});`};static ɵfac=function(n){return new(n||i)};static ɵcmp=zw({type:i,selectors:[[`surface-doc`]],decls:10,vars:2,consts:[[3,`code`,`hideToggleCode`]],template:function(n,r){n&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,` The color scheme palette that varies between light and dark modes is specified with the surface tokens. Example below uses `),Es(3,`i`),FT(4,`zinc`),Il(),FT(5,` for light mode and `),Es(6,`i`),FT(7,`slategray`),Il(),FT(8,` for dark mode. With this setting, light mode, would have a grayscale tone and dark mode would include bluish tone. `),Il()(),wm(9,`app-code`,0)),n&2&&(hC(9),Cm(`code`,r.code)(`hideToggleCode`,!0))},dependencies:[ya,q$1],encapsulation:2})}return i})();var se=(()=>{class i{code={typescript:`import { ApplicationConfig } from '@angular/core';
import { ArkTheme, provideArkNG } from 'ark-ng/config';

export const appConfig: ApplicationConfig = {
    providers: [
        provideArkNG({
            theme: {
                preset: ArkTheme
            }
        })
    ]
};`};static ɵfac=function(n){return new(n||i)};static ɵcmp=zw({type:i,selectors:[[`theme-doc`]],decls:7,vars:2,consts:[[3,`code`,`hideToggleCode`]],template:function(n,r){n&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`The `),Es(3,`i`),FT(4,`theme`),Il(),FT(5,` property is used to customize the initial theme.`),Il()(),wm(6,`app-code`,0)),n&2&&(hC(6),Cm(`code`,r.code)(`hideToggleCode`,!0))},dependencies:[ya,q$1],encapsulation:2})}return i})();var me=(()=>{class i{code1={typescript:`import { updatePreset } from 'ark-ng/config';`};code2={typescript:`changePrimaryColor() {
    updatePreset({
        semantic: {
            primary: {
                50: '{indigo.50}',
                100: '{indigo.100}',
                200: '{indigo.200}',
                300: '{indigo.300}',
                400: '{indigo.400}',
                500: '{indigo.500}',
                600: '{indigo.600}',
                700: '{indigo.700}',
                800: '{indigo.800}',
                900: '{indigo.900}',
                950: '{indigo.950}'
            }
        }
    })
}`};static ɵfac=function(n){return new(n||i)};static ɵcmp=zw({type:i,selectors:[[`updatepreset-doc`]],decls:5,vars:4,consts:[[1,`block`,`mb-4`,3,`code`,`hideToggleCode`],[3,`code`,`hideToggleCode`]],template:function(n,r){n&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`Merges the provided tokens to the current preset, an example would be changing the primary color palette dynamically.`),Il()(),wm(3,`app-code`,0)(4,`app-code`,1)),n&2&&(hC(3),Cm(`code`,r.code1)(`hideToggleCode`,!0),hC(),Cm(`code`,r.code2)(`hideToggleCode`,!0))},dependencies:[ya,q$1],encapsulation:2})}return i})();var fe=(()=>{class i{code1={typescript:`import { updatePrimaryPalette } from 'ark-ng/config';`};code2={typescript:`changePrimaryColor() {
    updatePrimaryPalette({
        50: '{indigo.50}',
        100: '{indigo.100}',
        200: '{indigo.200}',
        300: '{indigo.300}',
        400: '{indigo.400}',
        500: '{indigo.500}',
        600: '{indigo.600}',
        700: '{indigo.700}',
        800: '{indigo.800}',
        900: '{indigo.900}',
        950: '{indigo.950}'
    });
}`};static ɵfac=function(n){return new(n||i)};static ɵcmp=zw({type:i,selectors:[[`updateprimarypalette-doc`]],decls:8,vars:4,consts:[[1,`block`,`mb-4`,3,`code`,`hideToggleCode`],[3,`code`,`hideToggleCode`]],template:function(n,r){n&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`Updates the primary colors, this is a shorthand to do the same update using `),Es(3,`i`),FT(4,`updatePreset`),Il(),FT(5,`.`),Il()(),wm(6,`app-code`,0)(7,`app-code`,1)),n&2&&(hC(6),Cm(`code`,r.code1)(`hideToggleCode`,!0),hC(),Cm(`code`,r.code2)(`hideToggleCode`,!0))},dependencies:[ya,q$1],encapsulation:2})}return i})();var ue=(()=>{class i{code1={typescript:`import { updateSurfacePalette } from 'ark-ng/config';`};code2={typescript:`changeSurfaces() {
    //changes surfaces both in light and dark mode
    updateSurfacePalette({
        50: '{zinc.50}',
        // ...
        950: '{zinc.950}'
    });
}`};code3={typescript:`const changeLightSurfaces() {
    //changes surfaces only in light
    updateSurfacePalette({
        light: {
            50: '{zinc.50}',
            // ...
            950: '{zinc.950}'
        }
    });
}`};code4={typescript:`function changeDarkSurfaces() {
    //changes surfaces only in dark mode
    updateSurfacePalette({
        dark: {
            50: '{zinc.50}',
            // ...
            950: '{zinc.950}'
        }
    });
}`};static ɵfac=function(n){return new(n||i)};static ɵcmp=zw({type:i,selectors:[[`updatesurfacepalette-doc`]],decls:10,vars:8,consts:[[1,`block`,`mb-4`,3,`code`,`hideToggleCode`],[3,`code`,`hideToggleCode`]],template:function(n,r){n&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`Updates the surface colors, this is a shorthand to do the same update using `),Es(3,`i`),FT(4,`updatePreset`),Il(),FT(5,`.`),Il()(),wm(6,`app-code`,0)(7,`app-code`,0)(8,`app-code`,0)(9,`app-code`,1)),n&2&&(hC(6),Cm(`code`,r.code1)(`hideToggleCode`,!0),hC(),Cm(`code`,r.code2)(`hideToggleCode`,!0),hC(),Cm(`code`,r.code3)(`hideToggleCode`,!0),hC(),Cm(`code`,r.code4)(`hideToggleCode`,!0))},dependencies:[ya,q$1],encapsulation:2})}return i})();var he=(()=>{class i{code1={typescript:`import { usePreset } from 'ark-ng/config';`};code2={typescript:`onButtonClick() {
    usePreset(MyPreset);
}`};static ɵfac=function(n){return new(n||i)};static ɵcmp=zw({type:i,selectors:[[`usepreset-doc`]],decls:5,vars:4,consts:[[1,`block`,`mb-4`,3,`code`,`hideToggleCode`],[3,`code`,`hideToggleCode`]],template:function(n,r){n&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`Replaces the current presets entirely, common use case is changing the preset dynamically at runtime.`),Il()(),wm(3,`app-code`,0)(4,`app-code`,1)),n&2&&(hC(3),Cm(`code`,r.code1)(`hideToggleCode`,!0),hC(),Cm(`code`,r.code2)(`hideToggleCode`,!0))},dependencies:[ya,q$1],encapsulation:2})}return i})();var ge=(()=>{class i{docs=[{id:`architecture`,label:`Architecture`,component:O},{id:`configuration`,label:`Configuration API`,children:[{id:`theme`,label:`Theme`,component:se},{id:`options`,label:`Options`,component:oe}]},{id:`presets`,label:`Presets`,component:ne},{id:`reserved`,label:`Reserved Keys`,component:H},{id:`colors`,label:`Colors`,component:$},{id:`darkmode`,label:`Dark Mode`,component:Y},{id:`customization`,label:`Customization`,children:[{id:`definepreset`,label:`definePreset`,component:K},{id:`colorscheme`,label:`Color Scheme`,component:j},{id:`primary`,label:`Primary`,component:re},{id:`surface`,label:`Surface`,component:pe},{id:`noir`,label:`Noir`,component:te},{id:`font`,label:`Font`,component:Z},{id:`forms`,label:`Forms`,component:ee},{id:`focusring`,label:`Focus Ring`,component:X},{id:`component`,label:`Component`,component:q},{id:`extend`,label:`Extend`,component:Q}]},{id:`scopedtokens`,label:`Scoped Tokens`,component:de},{id:`utils`,label:`Utils`,children:[{id:`usepreset`,label:`usePreset`,component:he},{id:`updatepreset`,label:`updatePreset`,component:me},{id:`updateprimarypalette`,label:`updatePrimaryPalette`,component:fe},{id:`updatesurfacepalette`,label:`updateSurfacePalette`,component:ue},{id:`dt`,label:`$dt`,component:J},{id:`Palette`,label:`palette`,component:ie}]},{id:`csslayer`,label:`CSS Layer`,children:[{id:`specificity`,label:`Specificity`,component:le},{id:`reset`,label:`Reset`,component:ae}]},{id:`scale`,label:`Scale`,component:ce}];static ɵfac=function(n){return new(n||i)};static ɵcmp=zw({type:i,selectors:[[`ng-component`]],decls:1,vars:1,consts:[[`docTitle`,`Styled Mode`,`header`,`Styled Mode`,`description`,`Choose from a variety of pre-styled themes or develop your own.`,`docType`,`page`,3,`docs`]],template:function(n,r){n&1&&wm(0,`app-doc`,0),n&2&&Cm(`docs`,r.docs)},dependencies:[ta],encapsulation:2})}return i})();var ye=(()=>{class i{cities;selectedCity;ngOnInit(){this.cities=[{name:`New York`,code:`NY`},{name:`Rome`,code:`RM`},{name:`London`,code:`LDN`},{name:`Istanbul`,code:`IST`},{name:`Paris`,code:`PRS`}]}static ɵfac=function(n){return new(n||i)};static ɵcmp=zw({type:i,selectors:[[`architecture-doc`]],decls:8,vars:3,consts:[[1,`card`,`flex`,`justify-center`],[`optionLabel`,`name`,`placeholder`,`Unstyled Select`,`appendTo`,`body`,3,`ngModelChange`,`options`,`ngModel`,`unstyled`]],template:function(n,r){n&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,` The term `),Es(3,`i`),FT(4,`unstyled`),Il(),FT(5,` is used to define an alternative styling approach instead of the default theming with design tokens. In unstyled mode the css variables of the design tokens and the css rule sets that utilize them are not included. Here is an example of an Unstyled Select, the core functionality and accessibility is provided whereas styling is not included. `),Il()(),Es(6,`div`,0)(7,`ark-select`,1),KC(),Xm(`ngModelChange`,function(u){return VT(r.selectedCity,u)||(r.selectedCity=u),u}),Il()()),n&2&&(hC(7),Cm(`options`,r.cities),Km(`ngModel`,r.selectedCity),Cm(`unstyled`,!0),JC())},dependencies:[q$1,Mn$1,_t,Fn,Mn,en],encapsulation:2})}return i})();var we=()=>({root:`bg-teal-500 hover:bg-teal-700 active:bg-teal-900 cursor-pointer py-2 px-4 rounded-full border-0 flex gap-2`,label:`text-white font-bold text-lg`,icon:`text-white !text-xl`});var xe=(()=>{class i{code={html:`<ark-button
    label="Search"
    icon="pi pi-search"
    [unstyled]="true"
    [pt]="{ 
        root: 'bg-teal-500 hover:bg-teal-700 active:bg-teal-900 cursor-pointer py-2 px-4 rounded-full border-0 flex gap-2', 
        label: 'text-white font-bold text-lg', 
        icon: 'text-white !text-xl' 
    }"
/>`};static ɵfac=function(n){return new(n||i)};static ɵcmp=zw({type:i,selectors:[[`example-doc`]],decls:29,vars:4,consts:[[`routerLink`,`/passthrough`,1,`text-primary`,`font-medium`,`hover:underline`],[1,`card`,`flex`,`justify-center`],[`label`,`Search`,`icon`,`pi pi-search`,3,`unstyled`,`pt`],[`hideToggleCode`,``,`hideStackBlitz`,``,3,`code`]],template:function(n,r){n&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,` Unstyled components require styling using your preferred approach. We recommend using Tailwind CSS with PassThrough attributes, a combination that works seamlessly together. The `),Es(3,`i`),FT(4,`tailwindcss-primeui`),Il(),FT(5,` even provides special variants such as `),Es(6,`i`),FT(7,`p-outlined:`),Il(),FT(8,`, `),Es(9,`i`),FT(10,`p-vertical`),Il(),FT(11,` for the PrimeNG components. `),Il(),Es(12,`p`),FT(13,` The example below demonstrates how to style a button component with Tailwind CSS using PassThrough attributes. Before you begin, refer to the `),Es(14,`a`,0),FT(15,`pass through`),Il(),FT(16,` section in the button documentation to familiarize yourself with the component's internal structure and PassThrough attributes. In this example, we'll target the `),Es(17,`i`),FT(18,`root`),Il(),FT(19,`, `),Es(20,`i`),FT(21,`label`),Il(),FT(22,` and `),Es(23,`i`),FT(24,`icon`),Il(),FT(25,` elements to apply custom styles. `),Il(),Es(26,`div`,1),wm(27,`ark-button`,2),Il(),wm(28,`app-code`,3),Il()),n&2&&(hC(27),Cm(`unstyled`,!0)(`pt`,zT(3,we)),hC(),Cm(`code`,r.code))},dependencies:[q$1,Fn,ys,Ht,ya,z9,st],encapsulation:2})}return i})();var Se=(()=>{class i{code={typescript:`import { ApplicationConfig } from '@angular/core';

import { provideArkNG } from 'ark-ng/config';

export const appConfig: ApplicationConfig = {
    providers: [
        provideArkNG({
            unstyled: true,
            pt: {
                button: {
                    root: 'bg-teal-500 hover:bg-teal-700 active:bg-teal-900 cursor-pointer py-2 px-4 rounded-full border-0 flex gap-2',
                    label: 'text-white font-bold text-lg',
                    icon: 'text-white !text-xl'
                }
            }
        })
    ]
};`};static ɵfac=function(n){return new(n||i)};static ɵcmp=zw({type:i,selectors:[[`global-doc`]],decls:10,vars:1,consts:[[`hideToggleCode`,``,`importCode`,``,`hideStackBlitz`,``,3,`code`]],template:function(n,r){n&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,` A global configuration can be created at application level to avoid repetition via the global `),Es(3,`i`),FT(4,`pt`),Il(),FT(5,` option so that the styles can be shared from a single location. A particular component can still override a global configuration with its own `),Es(6,`i`),FT(7,`pt`),Il(),FT(8,` property. `),Il(),wm(9,`app-code`,0),Il()),n&2&&(hC(9),Cm(`code`,r.code))},dependencies:[ya,q$1,z9],encapsulation:2})}return i})();var ve=(()=>{class i{code1={typescript:`import { ApplicationConfig } from '@angular/core';

import { provideArkNG } from 'ark-ng/config';

export const appConfig: ApplicationConfig = {
    providers: [
        provideArkNG({
            unstyled: true
        })
    ]
};`};code2={html:`<div class="card flex justify-center items-center gap-2">
    <ark-button label="Styled" icon="pi pi-check" />
    <ark-button label="Unstyled" icon="pi pi-check" [unstyled]="true" />
</div>`};static ɵfac=function(n){return new(n||i)};static ɵcmp=zw({type:i,selectors:[[`setup-doc`]],decls:16,vars:3,consts:[[`hideToggleCode`,``,`importCode`,``,`hideStackBlitz`,``,3,`code`],[1,`mt-4`],[1,`card`,`flex`,`justify-center`,`items-center`,`gap-4`],[`label`,`Styled`,`icon`,`pi pi-check`],[`label`,`Unstyled`,`icon`,`pi pi-check`,3,`unstyled`],[`hideToggleCode`,``,`hideStackBlitz`,``,3,`code`]],template:function(n,r){n&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`Unstyled mode is enabled for the whole suite by enabling `),Es(3,`i`),FT(4,`unstyled`),Il(),FT(5,` option during PrimeNG installation.`),Il(),wm(6,`app-code`,0),Es(7,`p`,1),FT(8,`Alternatively even in the default styled mode, a particular component can still be used as unstyled by adding the `),Es(9,`i`),FT(10,`unstyled`),Il(),FT(11,` prop of the component.`),Il(),Es(12,`div`,2),wm(13,`ark-button`,3)(14,`ark-button`,4),Il(),wm(15,`app-code`,5),Il()),n&2&&(hC(6),Cm(`code`,r.code1),hC(8),Cm(`unstyled`,!0),hC(),Cm(`code`,r.code2))},dependencies:[ya,q$1,z9,st],encapsulation:2})}return i})();var be=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵcmp=zw({type:i,selectors:[[`voltui-doc`]],decls:8,vars:0,consts:[[`href`,`https://volt.primevue.org`,`target`,`_blank`,`rel`,`noopener noreferrer`]],template:function(n,r){n&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,` Tailwind CSS is perfect fit for the unstyled mode, PrimeTek has even initiated a new UI library called `),Es(3,`a`,0),FT(4,`Volt UI`),Il(),FT(5,` based on the unstyled PrimeVue and Tailwind CSS v4. Volt follows the code ownership model where the components are located in the application codebase rather than node_modules. All components within Volt are essentially wrapped versions of the unstyled equivalents, with an added layer of theming through Tailwind CSS v4. This approach, along with the templating features, offers complete control over the theming and presentation. `),Il(),Es(6,`p`),FT(7,` Volt will also be available for PrimeReact. In the future, PrimeTek may bring Volt to Angular via PrimeNG if there is significant community demand. Currently, Volt-Vue can serve as a reference when styling your unstyled PrimeNG components with Tailwind CSS. `),Il()())},dependencies:[q$1],encapsulation:2})}return i})();var ke=(()=>{class i{docs=[{id:`architecture`,label:`Architecture`,component:ye},{id:`setup`,label:`Setup`,component:ve},{id:`example`,label:`Example`,component:xe},{id:`global`,label:`Global`,component:Se},{id:`volt`,label:`Volt UI`,component:be}];static ɵfac=function(n){return new(n||i)};static ɵcmp=zw({type:i,selectors:[[`ng-component`]],decls:1,vars:1,consts:[[`docTitle`,`Unstyled Mode`,`header`,`Unstyled`,`description`,`Theming PrimeNG with alternative styling approaches.`,`docType`,`page`,3,`docs`]],template:function(n,r){n&1&&wm(0,`app-doc`,0),n&2&&Cm(`docs`,r.docs)},dependencies:[ta],encapsulation:2})}return i})();var ci=[{path:`styled`,component:ge},{path:`unstyled`,component:ke}];export{ci as default};