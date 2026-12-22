var AshmereBattlefieldBundle=(function(H){"use strict";var D_=Object.defineProperty;var U_=(H,ot,si)=>ot in H?D_(H,ot,{enumerable:!0,configurable:!0,writable:!0,value:si}):H[ot]=si;var P=(H,ot,si)=>U_(H,typeof ot!="symbol"?ot+"":ot,si);const ot=(...i)=>i.map(([e,t])=>({kind:"fire",u:e,v:t})),si=(...i)=>i.map(([e,t])=>({kind:"fire",u:e,v:t,green:!0})),wt=(...i)=>i.map(([e,t])=>({kind:"fire",u:e,v:t,size:.5})),Bs=(...i)=>i.map(([e,t])=>({kind:"smoke",u:e,v:t,dark:!0})),Me=(...i)=>i.map(([e,t])=>({kind:"lamp",u:e,v:t})),Fe=(...i)=>i.map(([e,t])=>({kind:"smoke",u:e,v:t})),re=(i,e=.1)=>({kind:"mist",v:i,alpha:e}),Ae=(i,e)=>({kind:"fall",what:i,count:e}),V=(i,e,t,n,r,s)=>({kind:i,u:e,v:t,w:n,h:r,count:s}),ai=(i,e)=>({kind:"lightning",u:i,v:e}),Br=i=>(e,t,n,r)=>({kind:i,u:e,v:t,ru:n,rv:r}),dt=Br("leaves"),Ee=Br("cloth"),Ce=Br("water"),X=Br("sky"),G=(i,...e)=>({warps:i,effects:e.flat()}),ku={"salt-refinery-battle":G([Ce(.5,.515,.075,.032),X(.5,.38,.03,.065),X(.5,.03,.3,.05)],ot([.2,.47],[.8,.47]),Me([.166,.425],[.833,.425]),Fe([.09,.09],[.29,.21],[.91,.08],[.72,.2]),re(.54,.14)),"silt-docks-battle":G([Ce(.5,.54,.17,.06),X(.5,.32,.038,.13)],Me([.142,.125],[.858,.125],[.216,.417],[.784,.417]),re(.5,.13),V("glint",.38,.5,.24,.08,10)),"lantern-square-battle":G([X(.39,.07,.12,.09),X(.66,.05,.07,.06)],Me([.242,.344],[.759,.344],[.075,.42],[.923,.42],[.37,.46],[.63,.46]),re(.54,.14),Ae("rain",45)),"high-terrace-battle":G([Ce(.5,.495,.14,.045),X(.63,.1,.15,.13)],ot([.203,.475],[.797,.475]),re(.46,.09)),"sunken-archive-battle":G([Ce(.5,.52,.15,.03)],ot([.2,.47],[.8,.47]),Me([.144,.4],[.855,.4],[.167,.333],[.831,.333]),si([.447,.345],[.553,.345]),re(.53,.13),V("drip",.3,.12,.4,.4,6),V("motes",.3,.2,.4,.35,18)),"cloister-of-ash-battle":G([X(.45,.1,.12,.1)],ot([.203,.475],[.797,.475]),Ae("ash",22),re(.52,.11)),"drowned-vaults-battle":G([Ce(.5,.54,.12,.06),Ce(.5,.08,.05,.1)],si([.2,.47],[.8,.47]),V("drip",.28,.42,.03,.15,14),V("drip",.69,.42,.03,.15,14),V("drip",.34,.1,.32,.4,7),re(.53,.14)),"greenwood-battle":G([dt(.1,.07,.18,.17),dt(.9,.07,.18,.17),dt(.31,.06,.12,.13),dt(.69,.06,.12,.13),dt(.5,.04,.14,.08)],Me([.153,.344],[.31,.378],[.695,.39],[.847,.344]),Ae("leaves",11),re(.5,.07),V("motes",.3,.2,.4,.37,16)),"old-harrow-manor-battle":G([dt(.09,.06,.13,.13),dt(.91,.06,.13,.13),X(.44,.05,.14,.06)],ot([.2,.47],[.8,.47]),Me([.15,.375],[.85,.375]),Ae("leaves",9),re(.51,.1)),"granary-mill-battle":G([dt(.395,.47,.08,.05),X(.4,.1,.11,.1),Ce(.695,.45,.03,.07)],Me([.158,.34],[.842,.34]),V("drip",.685,.4,.02,.1,9),V("motes",.25,.3,.5,.27,34)),"tourney-ground-battle":G([Ee(.155,.045,.04,.06),Ee(.85,.05,.04,.06),Ee(.32,.25,.035,.035),Ee(.41,.27,.03,.03),Ee(.6,.25,.035,.035),Ee(.11,.2,.11,.06),Ee(.89,.2,.11,.06),Ee(.2,.58,.05,.075),Ee(.8,.58,.05,.075),X(.5,.13,.22,.15)],ot([.063,.49],[.94,.49],[.33,.455],[.67,.455]),V("motes",.25,.32,.5,.25,22)),"gaunts-keep-battle":G([X(.63,.09,.16,.11),X(.22,.06,.08,.07)],ot([.203,.475],[.797,.475]),Ae("rain",75),ai(.42,.1),re(.5,.11)),"scorched-ring-battle":G([X(.5,.1,.33,.12)],ot([.2,.47],[.8,.47]),wt([.336,.366],[.657,.366],[.968,.385],[.03,.44]),Bs([.36,.33],[.675,.33],[.455,.39]),V("embers",.05,.3,.9,.27,16),Ae("ash",12)),"inside-the-hill-battle":G([],ot([.2,.47],[.8,.47]),Me([.36,.35],[.64,.35]),V("motes",.25,.15,.5,.42,30),re(.53,.11)),"living-hoard-battle":G([],{kind:"lamp",u:.5,v:.4,size:3.4},ot([.2,.47],[.8,.47]),V("glint",.02,.55,.28,.2,14),V("glint",.7,.55,.28,.2,14),V("glint",.34,.45,.32,.12,12),V("motes",.3,.2,.4,.37,26)),"solstice-concourse":G([],ot([.106,.51],[.216,.69],[.32,.625],[.62,.725],[.81,.625]),V("glint",.12,.05,.76,.17,20),Ae("snow",30)),"crystal-palace":G([],Me([.219,.547],[.78,.547],[.32,.59],[.68,.59],[.5,.355]),V("glint",.2,.1,.6,.55,26),V("motes",.3,.2,.4,.37,18)),"thaw-border-camp-battle":G([Ee(.2,.075,.06,.055),Ee(.12,.17,.11,.045),Ee(.84,.17,.11,.045),Ee(.16,.26,.03,.1),Ee(.83,.26,.03,.1),Ee(.36,.22,.05,.06),Ee(.66,.2,.05,.06)],ot([.06,.43],[.198,.375],[.945,.43],[.8,.375],[.356,.33],[.65,.35]),Fe([.62,.11],[.42,.12]),Ae("snow",20)),alderwick:G([],Fe([.117,.47],[.28,.4],[.555,.41],[.685,.385]),Me([.36,.56],[.45,.55],[.6,.66],[.3,.7]),Ae("snow",34)),"season-gates-battle":G([X(.5,.45,.06,.08)],ot([.203,.475],[.797,.475]),Ae("snow",30),re(.51,.13)),"season-gates-cracked-battle":G([X(.5,.45,.06,.08)],ot([.2,.47],[.8,.47]),Me([.4,.135],[.6,.135],[.42,.33],[.58,.33],[.48,.82],[.56,.88]),V("embers",.25,.3,.5,.27,12),Ae("snow",26)),"unnamed-hamlet-battle":G([dt(.06,.07,.08,.1),dt(.86,.06,.08,.08),dt(.33,.24,.05,.09)],Ae("snow",36),re(.49,.14)),"bell-vault":G([],Me([.58,.625]),V("motes",.3,.2,.45,.37,30),V("glint",.08,.36,.25,.45,10),V("glint",.62,.45,.2,.25,6)),"solstice-dais-battle":G([],Me([.152,.478],[.41,.49],[.59,.49],[.72,.478],[.85,.478]),V("glint",.2,.04,.6,.24,18),Ae("snow",22),re(.56,.11)),"gannet-reach-battle":G([X(.33,.14,.11,.13),X(.67,.14,.11,.13),X(.3,.45,.1,.06),X(.7,.45,.1,.06),Ee(.09,.26,.07,.14),Ee(.91,.26,.07,.14)],Me([.27,.425],[.73,.425]),re(.47,.16),V("motes",.3,.1,.4,.4,12)),"chainhead-pier-battle":G([X(.33,.09,.12,.1),X(.67,.09,.12,.1),Ee(.094,.28,.1,.07),Ee(.9,.3,.09,.07)],Me([.216,.33],[.786,.33]),re(.51,.14)),"merrow-lark-battle":G([Ee(.09,.16,.11,.2),Ee(.91,.16,.11,.2),X(.36,.39,.1,.08),X(.64,.39,.1,.08)],Me([.25,.43],[.75,.43]),re(.44,.2),re(.2,.12)),"admiralty-yards-battle":G([X(.5,.18,.2,.17),X(.5,.45,.15,.11),Ee(.33,.18,.08,.1),Ee(.67,.09,.08,.05)],Me([.18,.31],[.847,.294],[.62,.275],[.69,.41]),Ae("rain",80),ai(.52,.2),re(.55,.09)),"ballast-exchange-vaults-battle":G([],Me([.225,.48],[.9,.5]),V("motes",.45,.2,.22,.37,40),V("glint",.18,.5,.08,.24,7),V("glint",.85,.5,.11,.24,7)),"chain-wright-gantries-battle":G([X(.34,.24,.1,.14),X(.66,.24,.1,.14),Ee(.255,.18,.025,.14),Ee(.745,.24,.025,.12),Ee(.6,.13,.02,.14)],Me([.196,.44],[.804,.44]),re(.52,.15)),"long-reckoning-battle":G([X(.5,.2,.22,.17),Ee(.265,.165,.07,.07),Ee(.735,.23,.07,.07)],Me([.3,.38],[.7,.38]),Ae("rain",85),ai(.34,.18),ai(.66,.2)),"undercloud-chain-battle":G([X(.33,.2,.11,.17),X(.67,.2,.11,.17)],Me([.217,.367],[.78,.367]),Ae("rain",70),V("drip",.45,.25,.1,.35,18),re(.62,.16)),"salvage-nets-battle":G([Ee(.31,.19,.1,.15),Ee(.67,.19,.1,.15)],Me([.2,.29],[.8,.29]),Ae("rain",55),re(.52,.12)),"master-anchor-battle":G([X(.62,.14,.13,.11),X(.63,.42,.08,.05)],Me([.033,.35],[.23,.46],[.767,.46],[.945,.34]),re(.52,.16),re(.3,.08)),"chalk-pier-battle":G([Ce(.06,.515,.07,.045),Ce(.94,.515,.07,.045),Ce(.5,.38,.11,.04),X(.5,.05,.2,.06)],Me([.286,.267],[.71,.267]),re(.43,.16),V("motes",.25,.32,.5,.25,26)),"lantern-ward-battle":G([],Me([.053,.43],[.316,.497],[.8,.48],[.39,.5]),re(.54,.14),Ae("rain",38)),"sluice-vault-battle":G([Ce(.5,.4,.055,.2),Ce(.24,.58,.06,.05),Ce(.76,.58,.06,.05)],Me([.033,.356],[.21,.37],[.79,.37],[.967,.356]),V("drip",.47,.18,.06,.42,28),V("drip",.28,.1,.44,.45,6),re(.61,.14)),"chalk-galleries-battle":G([],Me([.055,.56],[.216,.556],[.31,.57],[.69,.57],[.78,.56],[.945,.56]),V("motes",.3,.1,.4,.47,36),re(.6,.07)),"surety-vaults-battle":G([],Me([.25,.2],[.75,.2],[.35,.32],[.65,.32]),V("motes",.3,.15,.4,.42,30),re(.56,.11)),"unwritten-margin-battle":G([Ee(.38,.36,.13,.17),Ee(.6,.32,.13,.17),X(.5,.52,.2,.1)],Me([.28,.186],[.74,.186]),Ae("pages",7),re(.52,.13)),"seat-of-the-ledger-battle":G([Ee(.13,.24,.045,.22),Ee(.95,.24,.045,.22)],Me([.6,.03]),V("motes",.46,.06,.24,.5,44))},Ue=(...i)=>i.map(([e,t])=>({kind:"lamp",u:e,v:t,size:.55})),Nu={"districts/cloister-of-ash":G([Ce(.86,.6,.1,.22),Ce(.76,.26,.14,.05)],Ue([.22,.73],[.3,.69],[.37,.57],[.45,.66],[.53,.68],[.6,.66],[.42,.72]),re(.8,.09)),"districts/drowned-vaults":G([Ce(.47,.87,.3,.1)],Me([.1,.4],[.9,.4],[.83,.27]),Ue([.26,.54],[.42,.52],[.67,.29],[.7,.54],[.91,.54]),re(.68,.11),V("glint",.3,.8,.4,.15,7),V("drip",.25,.1,.5,.45,5)),"districts/high-terrace":G([X(.2,.2,.2,.18)],Ue([.64,.29],[.72,.23],[.86,.36],[.87,.34],[.36,.68],[.51,.53]),Fe([.05,.52],[.56,.08],[.9,.04]),re(.72,.1),Ae("leaves",5)),"districts/lantern-square":G([X(.18,.1,.05,.1)],Me([.37,.23]),Ue([.37,.56],[.72,.29],[.79,.49],[.65,.47],[.87,.47]),re(.8,.1),Ae("rain",40)),"districts/salt-refinery":G([Ce(.09,.75,.09,.08),X(.12,.12,.11,.11)],ot([.76,.72]),wt([.64,.73],[.59,.72],[.43,.7]),Ue([.91,.2],[.72,.56]),Fe([.37,.09],[.54,.12],[.67,.07],[.81,.3],[.27,.34]),re(.82,.08),V("embers",.55,.45,.25,.28,10)),"districts/silt-docks":G([Ce(.7,.6,.07,.07),Ce(.55,.57,.08,.06)],Me([.17,.34]),Ue([.74,.41],[.92,.38],[.39,.5]),Fe([.23,.31]),re(.55,.11),V("glint",.62,.55,.2,.2,9)),"districts/sunken-archive":G([Ce(.46,.9,.22,.09)],Me([.285,.2],[.279,.58],[.83,.49]),Ue([.43,.57],[.52,.63],[.86,.61]),re(.74,.11),V("drip",.3,.1,.45,.5,6),V("motes",.25,.2,.5,.45,16)),"districts/watchtower":G([X(.14,.22,.15,.2),X(.74,.2,.22,.18),Ce(.7,.68,.18,.06),Ce(.17,.66,.1,.04)],ot([.335,.08]),Ue([.37,.56],[.37,.63]),Fe([.39,.05]),re(.68,.11),V("glint",.5,.65,.35,.15,7)),"plates/title-ashmere":G([Ce(.62,.84,.14,.13),Ce(.83,.86,.14,.1),X(.2,.14,.18,.12),X(.82,.12,.14,.1)],Me([.62,.12]),Fe([.66,.2],[.36,.36]),re(.66,.13),V("glint",.55,.75,.16,.2,8)),"plates/act-1-missing-ledger":G([],Me([.773,.3]),Ue([.554,.38],[.344,.22]),V("motes",.5,.15,.45,.5,18),V("drip",.08,.02,.4,.3,7)),"plates/act-2-the-rationing":G([X(.62,.14,.12,.12)],wt([.605,.74]),Ue([.545,.54]),Fe([.62,.68]),re(.6,.09),Ae("rain",55),V("embers",.55,.5,.1,.22,7)),"plates/act-3-the-long-dark":G([X(.3,.14,.2,.13),X(.92,.3,.09,.14),Ce(.9,.93,.1,.06)],Me([.722,.16]),Fe([.8,.14]),re(.76,.12),Ae("rain",45),V("embers",.7,.04,.25,.18,8)),"plates/act-4-drowned-vaults":G([Ce(.5,.87,.28,.12)],Ue([.444,.73]),re(.58,.12),V("drip",.15,.1,.65,.55,8),V("glint",.3,.8,.45,.16,7)),"wyrmtithe/districts/gaunts-keep":G([Ee(.47,.18,.04,.07),Ee(.545,.17,.04,.07),X(.13,.13,.09,.07),X(.78,.11,.12,.07),dt(.9,.65,.05,.09)],Fe([.353,.24]),V("motes",.1,.6,.8,.35,14)),"wyrmtithe/districts/granary-mill":G([Ce(.17,.72,.16,.09),X(.16,.2,.11,.07),X(.72,.16,.12,.07)],V("glint",.05,.66,.3,.12,9),V("motes",.25,.4,.55,.4,14)),"wyrmtithe/districts/greenwood":G([dt(.13,.49,.1,.15),dt(.34,.45,.11,.17),dt(.57,.52,.08,.12),dt(.76,.53,.11,.13),dt(.91,.55,.08,.13),X(.17,.16,.12,.08),X(.72,.13,.13,.08)],Ae("leaves",9),V("motes",.1,.4,.8,.35,14)),"wyrmtithe/districts/inside-the-hill":G([],re(.72,.13),V("motes",.15,.15,.7,.6,22),V("glint",.2,.06,.6,.16,5)),"wyrmtithe/districts/living-hoard":G([],V("glint",.05,.62,.3,.32,12),V("glint",.66,.62,.3,.32,12),V("motes",.2,.2,.6,.5,18),re(.62,.09)),"wyrmtithe/districts/old-harrow-manor":G([dt(.34,.45,.05,.09),dt(.2,.83,.16,.11),dt(.8,.83,.16,.11),X(.23,.15,.14,.08),X(.7,.13,.15,.08),X(.85,.25,.09,.06)],Ae("leaves",6),V("motes",.1,.5,.8,.4,14)),"wyrmtithe/districts/pips-hideout":G([dt(.11,.38,.13,.22),dt(.29,.3,.12,.13),dt(.71,.33,.12,.13),dt(.89,.38,.13,.22),Ce(.5,.83,.08,.06),X(.3,.07,.12,.05)],Fe([.465,.5]),Ae("leaves",8),V("motes",.2,.45,.6,.35,16)),"wyrmtithe/districts/scorched-ring":G([X(.2,.15,.2,.1),X(.8,.14,.18,.1)],Bs([.22,.52],[.14,.64]),Fe([.64,.38],[.65,.57],[.78,.55],[.4,.68]),Ae("ash",14),V("embers",.1,.55,.8,.25,9)),"wyrmtithe/districts/tithe-stone-shrine":G([X(.15,.13,.11,.07),X(.72,.1,.12,.07),dt(.91,.66,.05,.09),dt(.18,.86,.15,.08)],V("motes",.28,.3,.45,.45,20),V("glint",.46,.25,.08,.3,4)),"wyrmtithe/districts/tourney-ground":G([Ee(.11,.57,.11,.05),Ee(.88,.57,.11,.05),Ee(.4,.54,.09,.05),Ee(.62,.54,.09,.05),X(.17,.14,.12,.07),X(.72,.11,.13,.07)],Fe([.497,.14]),V("motes",.25,.6,.5,.35,12)),"wyrmtithe/districts/wyrmsfoot":G([Ee(.57,.68,.06,.07),X(.17,.14,.12,.07),X(.72,.11,.13,.07)],Fe([.497,.14],[.22,.58],[.78,.6]),V("motes",.1,.55,.8,.4,14)),"wyrmtithe/plates/title-wyrmtithe":G([X(.15,.17,.12,.07),X(.75,.14,.16,.08),dt(.9,.57,.06,.1),dt(.5,.88,.4,.1)],Fe([.357,.18]),re(.6,.07),V("motes",.1,.6,.8,.35,16)),"thornwinter/districts/alderwick":G([],Ue([.34,.62],[.41,.6],[.43,.7],[.62,.8],[.74,.74]),Fe([.22,.45],[.55,.44],[.68,.44],[.11,.6]),Ae("snow",30),V("glint",.2,.05,.6,.12,6)),"thornwinter/districts/alderwick-glazed":G([],Fe([.22,.45],[.68,.44]),Ae("snow",12),V("glint",.15,.35,.7,.45,18),re(.75,.09)),"thornwinter/districts/bell-vault":G([],Me([.58,.68]),V("motes",.25,.25,.55,.5,18),V("glint",.08,.3,.3,.5,8)),"thornwinter/districts/blank-gallery":G([],Ue([.34,.4],[.33,.55]),Ae("snow",26),re(.78,.08)),"thornwinter/districts/crystal-palace":G([],Ue([.22,.56],[.32,.61],[.68,.61],[.78,.56],[.5,.29],[.33,.74],[.66,.74],[.41,.72],[.59,.72]),V("glint",.2,.1,.6,.55,14),V("motes",.25,.2,.5,.5,14)),"thornwinter/districts/crystal-palace-glazed":G([],wt([.33,.77],[.65,.73]),Ue([.49,.68],[.53,.64],[.63,.66]),V("glint",.15,.1,.7,.75,22),re(.76,.09)),"thornwinter/districts/season-gates":G([],ot([.475,.72]),wt([.315,.27],[.625,.19]),Ue([.49,.62],[.45,.86],[.8,.17]),Ae("snow",30),V("embers",.4,.45,.18,.4,14)),"thornwinter/districts/season-gates-cracked":G([],ot([.475,.72],[.48,.58]),wt([.362,.2],[.63,.13]),Bs([.48,.5]),Ae("snow",40),V("embers",.36,.35,.26,.5,22)),"thornwinter/districts/season-gates-hushed":G([],Ae("snow",12),re(.84,.13),Fe([.475,.82]),V("glint",.15,.3,.7,.4,12)),"thornwinter/districts/solstice-concourse":G([],wt([.11,.6],[.215,.58],[.21,.74],[.32,.7],[.615,.76],[.81,.66],[.675,.69]),Ue([.33,.55],[.4,.5],[.62,.53],[.72,.56]),Ae("snow",26)),"thornwinter/districts/solstice-concourse-glazed":G([],Ue([.37,.4],[.64,.42]),Ae("snow",10),V("glint",.1,.3,.8,.5,20),re(.72,.08)),"thornwinter/districts/solstice-dais":G([],wt([.22,.66],[.78,.66]),Ue([.405,.62],[.595,.62],[.29,.62],[.71,.62]),V("motes",.25,.1,.5,.6,20),V("glint",.28,.03,.44,.25,8),Ae("snow",10)),"thornwinter/districts/thaw-border-camp":G([Ee(.23,.16,.07,.07),Ee(.495,.3,.025,.08),Ee(.375,.27,.025,.05),Ee(.84,.4,.035,.05),X(.7,.13,.2,.11)],ot([.385,.7]),wt([.555,.63],[.647,.59],[.774,.52]),Fe([.39,.62],[.776,.47]),Ae("snow",30),V("embers",.3,.4,.4,.3,12)),"thornwinter/districts/unnamed-hamlet":G([],Ae("snow",30),re(.66,.11),Fe([.27,.17],[.84,.13])),"thornwinter/plates/act1-cracked-weir":G([],Ue([.465,.84],[.5,.66],[.36,.68],[.62,.66]),Fe([.46,.82]),Ae("snow",36),V("embers",.28,.45,.45,.4,18)),"thornwinter/plates/act1-frost-strangers":G([],Me([.443,.54]),Ae("snow",28),re(.86,.09)),"thornwinter/plates/act1-frozen-causeway":G([X(.2,.14,.18,.12)],Me([.277,.32]),Ue([.73,.52]),Ae("snow",24),re(.62,.11),V("glint",.55,.62,.35,.2,10),V("motes",.35,.3,.2,.2,10)),"thornwinter/plates/act1-glass-freeze":G([],wt([.195,.29],[.365,.33],[.52,.34],[.845,.33]),V("glint",.1,.05,.8,.6,22),V("motes",.3,.1,.4,.5,14)),"thornwinter/plates/act1-thaw-ultimatum":G([Ee(.13,.17,.035,.05)],ot([.066,.55]),wt([.46,.55]),Fe([.07,.47],[.45,.49]),Ae("snow",28),V("embers",.02,.3,.3,.3,9)),"thornwinter/plates/act2-bell-vault":G([],ot([.845,.46]),wt([.655,.47]),Fe([.85,.38]),re(.6,.1),Ae("snow",14),V("glint",.05,.1,.3,.45,9)),"thornwinter/plates/act2-trial-hospitality":G([Ee(.355,.24,.07,.14),Ee(.08,.3,.03,.04)],ot([.208,.52],[.802,.56]),wt([.705,.53]),Fe([.21,.45],[.8,.48]),Ae("snow",34),V("embers",.25,.15,.55,.35,16)),"thornwinter/plates/act2-wren-stepout":G([],Me([.599,.25],[.801,.18]),Fe([.05,.5],[.1,.72],[.86,.4]),Ae("snow",26),re(.72,.09)),"thornwinter/plates/act3-blank-gallery":G([],V("motes",.15,.15,.25,.55,22),V("motes",.45,.25,.4,.45,10),Fe([.17,.62])),"thornwinter/plates/act3-crystal-coup":G([],wt([.172,.29],[.44,.38],[.9,.31]),Ue([.595,.42],[.688,.44],[.87,.39]),Ae("snow",16),V("glint",.08,.3,.55,.4,20),re(.7,.09)),"thornwinter/plates/act3-spoken-name":G([],Me([.447,.52]),wt([.62,.68]),V("motes",.35,.3,.2,.35,20),V("glint",.55,.2,.4,.45,9)),"thornwinter/plates/act4-founding-ring":G([],Me([.594,.58]),Ae("snow",16),V("motes",.25,.3,.55,.5,14)),"thornwinter/plates/act4-solstice-dais":G([X(.5,.33,.08,.18)],wt([.092,.57],[.232,.57],[.907,.57]),Fe([.5,.52]),V("motes",.3,.1,.4,.6,26),Ae("snow",10)),"book4/districts/admiralty-yards":G([Ee(.875,.085,.035,.04),X(.12,.2,.11,.14),X(.1,.85,.11,.13)],wt([.78,.79],[.83,.54]),Fe([.77,.66],[.84,.47]),re(.86,.11)),"book4/districts/admiralty-yards-becalmed":G([],wt([.78,.79]),Fe([.77,.66]),re(.85,.12)),"book4/districts/ballast-exchange":G([X(.645,.44,.04,.12),X(.74,.4,.035,.12)],Ue([.09,.27],[.11,.48],[.2,.5],[.1,.7]),V("motes",.25,.15,.55,.65,22),V("glint",.05,.2,.25,.55,9)),"book4/districts/ballast-exchange-becalmed":G([],Ue([.09,.27],[.11,.48],[.1,.7]),V("motes",.25,.15,.55,.65,10),re(.84,.09)),"book4/districts/caldra":G([X(.52,.1,.11,.1),X(.76,.14,.14,.12),Ce(.55,.85,.22,.07),Ce(.87,.77,.09,.14)],Ue([.16,.65],[.21,.8],[.29,.52],[.42,.66],[.59,.71],[.7,.65],[.87,.59]),Fe([.24,.3],[.64,.38]),re(.56,.07),V("glint",.35,.78,.45,.14,10)),"book4/districts/chain-wright-gantries":G([X(.75,.27,.08,.11),X(.76,.7,.13,.2),X(.32,.8,.09,.09)],Ue([.3,.47],[.265,.66],[.31,.67]),re(.84,.1),V("motes",.3,.3,.45,.5,10)),"book4/districts/chain-wright-gantries-becalmed":G([],Ue([.3,.47],[.265,.66],[.31,.67]),re(.82,.12)),"book4/districts/chainhead":G([X(.43,.6,.06,.06),X(.58,.6,.06,.06),X(.14,.14,.09,.09),X(.86,.14,.09,.09)],re(.9,.11),V("glint",.25,.45,.5,.35,6)),"book4/districts/chainhead-becalmed":G([],re(.6,.09),re(.9,.11)),"book4/districts/chainhead-listing":G([Ce(.5,.58,.11,.09),X(.15,.13,.13,.1),X(.82,.13,.13,.1)],Fe([.46,.62],[.55,.62]),Ae("rain",55),V("glint",.4,.52,.2,.12,12),ai(.2,.08)),"book4/districts/gannet-reach":G([Ee(.425,.15,.045,.04),Ee(.57,.27,.035,.035),X(.08,.22,.09,.12),X(.88,.24,.12,.14),X(.1,.8,.12,.13),X(.84,.86,.14,.1)],Fe([.33,.1]),re(.9,.1)),"book4/districts/gannet-reach-becalmed":G([],re(.55,.08),re(.88,.12)),"book4/districts/master-anchor":G([X(.7,.09,.14,.09),X(.32,.07,.11,.07)],Ue([.1,.72],[.065,.5],[.86,.75],[.78,.55],[.22,.5]),re(.68,.1),Ae("rain",40),V("glint",.3,.75,.4,.2,8)),"book4/districts/salvage-fleet":G([Ee(.36,.22,.07,.13),Ee(.45,.12,.05,.08),Ee(.57,.08,.08,.07),Ee(.12,.35,.035,.07),X(.13,.66,.13,.15),X(.3,.86,.15,.1)],re(.88,.11)),"book4/districts/signal-loft":G([X(.83,.82,.12,.13),X(.86,.68,.11,.08),X(.9,.42,.08,.1)],Me([.75,.57]),V("motes",.1,.25,.5,.55,14)),"book4/districts/undercloud":G([X(.2,.1,.19,.09),X(.77,.1,.2,.09),X(.22,.45,.18,.2),X(.78,.45,.18,.2)],Me([.59,.58]),V("drip",.42,.25,.18,.65,10),V("motes",.15,.3,.7,.6,18)),"book4/plates/title-book4":G([X(.36,.72,.1,.09),X(.68,.72,.09,.09),X(.1,.86,.13,.1),X(.91,.82,.08,.12),Ee(.47,.45,.035,.06)],re(.88,.1),V("glint",.3,.88,.4,.09,6)),"book4/plates/act1-becalm-arrival":G([Ee(.17,.11,.14,.05),Ee(.6,.14,.07,.07),Ee(.77,.21,.05,.12),Ee(.57,.3,.07,.05),X(.08,.68,.09,.12),X(.93,.62,.08,.1)],re(.72,.1),re(.9,.1)),"book4/plates/act1-drag-tide":G([Ce(.79,.3,.1,.15),Ce(.69,.82,.11,.14),Ce(.93,.62,.08,.2)],Fe([.76,.34],[.66,.88]),Ae("rain",30),V("glint",.62,.15,.3,.35,12),V("drip",.4,.65,.2,.25,6)),"book4/plates/act1-lit-lantern":G([X(.72,.25,.22,.18),X(.87,.55,.13,.13),Ce(.55,.92,.2,.08)],Me([.542,.8]),re(.9,.09),V("glint",.42,.8,.28,.18,9)),"book4/plates/act1-salvage-fleet":G([Ee(.14,.43,.035,.09),Ee(.63,.42,.07,.07),Ee(.86,.44,.06,.05),X(.22,.68,.11,.09),X(.07,.55,.07,.14)],re(.68,.1),re(.86,.08)),"book4/plates/act2-deck-duel":G([X(.63,.1,.11,.09),X(.88,.45,.11,.07),X(.04,.45,.06,.08)],Ae("rain",70),V("glint",.43,.3,.09,.14,8),V("embers",.42,.28,.12,.2,8),ai(.3,.06)),"book4/plates/act2-extra-place":G([X(.33,.37,.07,.1)],Me([.53,.51]),V("motes",.2,.2,.45,.65,22)),"book4/plates/act2-lantern-answers":G([Ce(.35,.57,.05,.17),Ce(.66,.34,.11,.14),Ce(.56,.24,.05,.12),X(.16,.72,.14,.13),X(.77,.7,.18,.15),X(.82,.17,.15,.11)],Ue([.531,.87]),Fe([.36,.72],[.66,.5])),"book4/plates/act3-anchorage-writ":G([],Me([.795,.55]),Ue([.457,.085],[.577,.25],[.63,.22],[.723,.29],[.785,.18],[.82,.29]),V("motes",.45,.15,.45,.5,14),V("drip",.2,.15,.17,.5,4)),"book4/plates/act3-lamp-house":G([X(.17,.2,.16,.15),X(.86,.62,.13,.2)],Ue([.385,.48],[.44,.44],[.455,.38],[.51,.49],[.585,.49],[.65,.49],[.71,.48]),Fe([.47,.17]),Ae("rain",30),re(.88,.09)),"book4/plates/act3-route-closes":G([X(.8,.14,.13,.08),X(.86,.43,.09,.07)],Fe([.36,.8],[.5,.82]),re(.8,.08),V("glint",.72,.28,.12,.1,4)),"book4/plates/act3-the-long-drop":G([X(.12,.4,.11,.25),X(.8,.45,.17,.25)],Me([.53,.45]),re(.88,.1),V("drip",.25,.1,.4,.8,14),Ae("rain",24)),"book4/plates/act4-caldra-dive":G([X(.2,.1,.19,.09),X(.78,.11,.18,.09),Ce(.3,.92,.12,.06)],Ue([.24,.72],[.45,.76],[.55,.82],[.75,.5],[.82,.62]),Fe([.55,.5]),re(.4,.08)),"book4/plates/act4-extra-place-below":G([X(.72,.29,.07,.07)],Me([.276,.61]),Ue([.66,.55],[.73,.58],[.41,.4]),V("motes",.15,.3,.4,.45,14)),"book4/plates/act4-wardens-sounding":G([X(.6,.1,.17,.09),Ce(.25,.32,.12,.04),Ce(.72,.31,.1,.04)],Ue([.1,.57],[.2,.67],[.275,.74],[.42,.83],[.6,.83],[.75,.79],[.805,.67],[.915,.75]),re(.5,.07),Ae("rain",20),V("motes",.2,.4,.6,.4,16)),"book4/plates/ending-break":G([Ce(.2,.42,.17,.07),Ce(.09,.64,.06,.07),Ce(.43,.56,.09,.07),X(.3,.16,.24,.1),dt(.95,.3,.04,.08)],Ue([.21,.66],[.43,.52]),V("glint",.15,.36,.3,.16,14),re(.9,.07)),"book4/plates/ending-merge":G([Ce(.5,.88,.09,.09),Ce(.52,.53,.05,.08),X(.38,.12,.16,.1),X(.82,.1,.09,.09)],Ue([.34,.83],[.63,.69],[.73,.64],[.8,.87],[.82,.38],[.16,.62]),V("motes",.3,.2,.35,.45,26),re(.72,.06)),"book4/plates/ending-renew":G([X(.62,.3,.07,.1),X(.89,.62,.11,.1),X(.33,.77,.08,.08)],Me([.095,.41],[.155,.41]),re(.66,.11),re(.8,.08),V("motes",.3,.3,.6,.4,14)),"book4/plates/ending-seat":G([X(.22,.17,.2,.13),X(.73,.19,.18,.13)],Me([.792,.67]),Fe([.81,.5]),re(.68,.13)),"book4/plates/epilogue-pell-ground":G([X(.57,.13,.06,.1)],Me([.442,.63]),re(.64,.13),Ae("rain",30),V("glint",.45,.7,.35,.25,7)),"book4/plates/epilogue-pell-sky":G([X(.75,.2,.2,.15),X(.84,.65,.15,.15),X(.55,.85,.13,.12)],Me([.152,.68]),re(.86,.1),V("motes",.35,.15,.55,.6,16)),"book5/districts/chalk-galleries":G([],Ue([.33,.73],[.665,.73],[.4,.56],[.6,.56],[.45,.58]),re(.7,.07),V("motes",.25,.2,.5,.55,20)),"book5/districts/margin-camp":G([],wt([.622,.73]),Ue([.23,.55],[.52,.66],[.68,.66]),Fe([.63,.66]),V("embers",.57,.45,.12,.25,8),V("motes",.2,.2,.6,.5,14)),"book5/districts/seat-of-the-ledger":G([],Ue([.22,.56],[.36,.55],[.64,.55],[.79,.56],[.27,.68],[.41,.68],[.59,.68],[.73,.68],[.25,.77],[.76,.78]),re(.72,.08),V("motes",.38,.05,.24,.6,30)),"book5/districts/surety-vaults":G([],Me([.3,.33],[.7,.44]),Ue([.5,.42],[.35,.81],[.4,.83],[.44,.84],[.73,.94],[.79,.91]),re(.76,.13),V("motes",.1,.25,.8,.55,20)),"book5/districts/unwritten-margin":G([X(.91,.3,.09,.22),X(.82,.88,.16,.1)],ot([.577,.52]),Me([.177,.27],[.38,.29]),Ae("pages",9),V("motes",.7,.05,.3,.9,30),V("embers",.53,.3,.12,.2,9)),"book5/plates/title-book5":G([Ce(.14,.73,.11,.08),Ce(.87,.73,.11,.08)],Me([.374,.41],[.632,.41]),Ue([.1,.49],[.19,.49],[.43,.49],[.57,.49],[.89,.49]),Fe([.09,.25],[.23,.22],[.73,.22]),re(.68,.13),re(.87,.08)),"book5/plates/act1-chalk-pier":G([Ce(.08,.78,.09,.13),Ce(.91,.63,.07,.07)],Me([.377,.56]),re(.46,.11),re(.7,.07),V("glint",.04,.68,.18,.18,4)),"book5/plates/act1-crossing":G([],Me([.625,.72]),re(.82,.13),re(.62,.07),V("motes",.3,.2,.45,.6,14)),"book5/plates/act1-weigh-engine":G([X(.15,.12,.13,.1),X(.88,.2,.11,.13),Ce(.2,.89,.18,.07),Ce(.68,.93,.16,.05)],Ue([.33,.77],[.61,.74],[.92,.66],[.86,.66]),Fe([.66,.1],[.54,.16],[.47,.42]),re(.8,.1),Ae("rain",60),ai(.2,.07)),"book5/plates/act2-breach":G([Ce(.72,.68,.018,.16)],Me([.384,.55]),Ue([.09,.66],[.155,.69],[.215,.73],[.25,.66],[.13,.53]),Fe([.72,.9]),re(.86,.09),V("motes",.55,.2,.35,.6,16)),"book5/plates/act2-greaves-tally":G([],Me([.545,.65]),V("motes",.3,.3,.45,.45,20),V("drip",.1,.08,.8,.5,5)),"book5/plates/act3-blank-gallery":G([],Ue([.125,.89],[.16,.85],[.66,.84],[.68,.88],[.7,.92],[.745,.91],[.35,.9]),V("motes",.3,.1,.55,.65,24),re(.68,.06)),"book5/plates/act3-margin-camp":G([],wt([.508,.78]),Me([.495,.69]),Ue([.095,.19],[.26,.55],[.34,.25],[.66,.25],[.74,.55],[.81,.33]),Fe([.51,.66]),V("embers",.44,.5,.14,.25,9)),"book5/plates/act3-tallyman-trial":G([],Me([.587,.91]),Fe([.425,.36],[.59,.36],[.5,.62]),Ae("pages",6),re(.72,.08),V("motes",.2,.15,.6,.6,22)),"book5/plates/act4-final-audit":G([],Ue([.412,.91],[.405,.75]),re(.8,.06),V("motes",.5,.02,.27,.65,30)),"book5/plates/act4-first-page":G([],Ue([.607,.51]),V("motes",.3,.15,.45,.55,22)),"book5/plates/closing-card":G([Ce(.62,.55,.3,.1),Ce(.2,.64,.09,.05),X(.3,.09,.22,.07),X(.8,.11,.16,.08)],Ue([.11,.42],[.21,.42],[.32,.41],[.43,.41],[.48,.41],[.61,.43],[.32,.62]),Ae("leaves",4),V("glint",.45,.45,.4,.18,10)),"book5/plates/ending-break":G([Ce(.85,.55,.04,.05)],Fe([.14,.62],[.55,.6]),Ae("pages",16),V("motes",.2,.05,.45,.6,30),V("glint",.8,.5,.12,.12,6)),"book5/plates/ending-merge":G([Ce(.62,.48,.14,.09),X(.72,.17,.18,.12)],Ue([.135,.33],[.18,.8],[.3,.72],[.4,.74],[.48,.79],[.53,.83],[.24,.83]),Fe([.25,.52],[.34,.5],[.74,.5],[.61,.75]),re(.56,.06),V("motes",.18,.08,.5,.22,24)),"book5/plates/ending-renew":G([],Ue([.45,.42],[.52,.39],[.54,.44],[.19,.5],[.81,.5]),Fe([.2,.7],[.8,.7]),V("motes",.2,.2,.6,.55,24)),"book5/plates/ending-seat":G([X(.74,.34,.06,.16)],Me([.402,.54]),Ue([.81,.87]),re(.45,.07),V("motes",.3,.2,.5,.55,18))};/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Os="174",Fu=0,il=1,Bu=2,rl=1,sl=2,Mn=3,zn=0,Gt=1,Kt=2,Gn=0,Ai=1,Or=2,al=3,ol=4,Ou=5,oi=100,Hu=101,zu=102,Gu=103,Vu=104,Wu=200,$u=201,Xu=202,qu=203,Hs=204,zs=205,Yu=206,ju=207,Ku=208,Zu=209,Ju=210,Qu=211,eh=212,th=213,nh=214,Gs=0,Vs=1,Ws=2,Ri=3,$s=4,Xs=5,qs=6,Ys=7,ll=0,ih=1,rh=2,Vn=0,sh=1,ah=2,oh=3,cl=4,lh=5,ch=6,dh=7,dl=300,Ci=301,Ii=302,js=303,Ks=304,Hr=306,Zs=1e3,En=1001,Js=1002,sn=1003,uh=1004,zr=1005,an=1006,Qs=1007,Wn=1008,wn=1009,ul=1010,hl=1011,dr=1012,ea=1013,li=1014,Tn=1015,ur=1016,ta=1017,na=1018,Pi=1020,fl=35902,pl=1021,ml=1022,on=1023,gl=1024,_l=1025,Li=1026,Di=1027,bl=1028,ia=1029,vl=1030,ra=1031,sa=1033,Gr=33776,Vr=33777,Wr=33778,$r=33779,aa=35840,oa=35841,la=35842,ca=35843,da=36196,ua=37492,ha=37496,fa=37808,pa=37809,ma=37810,ga=37811,_a=37812,ba=37813,va=37814,xa=37815,ya=37816,Sa=37817,Ma=37818,Ea=37819,wa=37820,Ta=37821,Xr=36492,Aa=36494,Ra=36495,xl=36283,Ca=36284,Ia=36285,Pa=36286,hh=3200,fh=3201,ph=0,mh=1,$n="",Pt="srgb",Ui="srgb-linear",qr="linear",pt="srgb",ki=7680,yl=519,gh=512,_h=513,bh=514,Sl=515,vh=516,xh=517,yh=518,Sh=519,Ml=35044,El="300 es",An=2e3,Yr=2001;class Ni{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],La=Math.PI/180,Da=180/Math.PI;function hr(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(kt[i&255]+kt[i>>8&255]+kt[i>>16&255]+kt[i>>24&255]+"-"+kt[e&255]+kt[e>>8&255]+"-"+kt[e>>16&15|64]+kt[e>>24&255]+"-"+kt[t&63|128]+kt[t>>8&255]+"-"+kt[t>>16&255]+kt[t>>24&255]+kt[n&255]+kt[n>>8&255]+kt[n>>16&255]+kt[n>>24&255]).toLowerCase()}function nt(i,e,t){return Math.max(e,Math.min(t,i))}function Mh(i,e){return(i%e+e)%e}function Ua(i,e,t){return(1-t)*i+t*e}function fr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Vt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class ut{constructor(e=0,t=0){ut.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Xe{constructor(e,t,n,r,s,a,o,l,c){Xe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=r[0],m=r[3],p=r[6],S=r[1],x=r[4],v=r[7],T=r[2],A=r[5],R=r[8];return s[0]=a*_+o*S+l*T,s[3]=a*m+o*x+l*A,s[6]=a*p+o*v+l*R,s[1]=c*_+h*S+u*T,s[4]=c*m+h*x+u*A,s[7]=c*p+h*v+u*R,s[2]=d*_+f*S+g*T,s[5]=d*m+f*x+g*A,s[8]=d*p+f*v+g*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+r*s*c-r*a*l}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*s,f=c*s-a*l,g=t*u+n*d+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=u*_,e[1]=(r*c-h*n)*_,e[2]=(o*n-r*a)*_,e[3]=d*_,e[4]=(h*t-r*l)*_,e[5]=(r*s-o*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ka.makeScale(e,t)),this}rotate(e){return this.premultiply(ka.makeRotation(-e)),this}translate(e,t){return this.premultiply(ka.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ka=new Xe;function wl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function pr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Eh(){const i=pr("canvas");return i.style.display="block",i}const Tl={};function ci(i){i in Tl||(Tl[i]=!0,console.warn(i))}function wh(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function Th(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Ah(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Al=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rl=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rh(){const i={enabled:!0,workingColorSpace:Ui,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===pt&&(r.r=Rn(r.r),r.g=Rn(r.g),r.b=Rn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pt&&(r.r=Fi(r.r),r.g=Fi(r.g),r.b=Fi(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===$n?qr:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ui]:{primaries:e,whitePoint:n,transfer:qr,toXYZ:Al,fromXYZ:Rl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Pt},outputColorSpaceConfig:{drawingBufferColorSpace:Pt}},[Pt]:{primaries:e,whitePoint:n,transfer:pt,toXYZ:Al,fromXYZ:Rl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Pt}}}),i}const st=Rh();function Rn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Fi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Bi;class Ch{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Bi===void 0&&(Bi=pr("canvas")),Bi.width=e.width,Bi.height=e.height;const n=Bi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Bi}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=pr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Rn(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Rn(t[n]/255)*255):t[n]=Rn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Ih=0;class Na{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ih++}),this.uuid=hr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Fa(r[a].image)):s.push(Fa(r[a]))}else s=Fa(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function Fa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ch.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ph=0;class Nt extends Ni{constructor(e=Nt.DEFAULT_IMAGE,t=Nt.DEFAULT_MAPPING,n=En,r=En,s=an,a=Wn,o=on,l=wn,c=Nt.DEFAULT_ANISOTROPY,h=$n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ph++}),this.uuid=hr(),this.name="",this.source=new Na(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==dl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zs:e.x=e.x-Math.floor(e.x);break;case En:e.x=e.x<0?0:1;break;case Js:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zs:e.y=e.y-Math.floor(e.y);break;case En:e.y=e.y<0?0:1;break;case Js:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Nt.DEFAULT_IMAGE=null,Nt.DEFAULT_MAPPING=dl,Nt.DEFAULT_ANISOTROPY=1;class xt{constructor(e=0,t=0,n=0,r=1){xt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(c+1)/2,v=(f+1)/2,T=(p+1)/2,A=(h+d)/4,R=(u+_)/4,U=(g+m)/4;return x>v&&x>T?x<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(x),r=A/n,s=R/n):v>T?v<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),n=A/r,s=U/r):T<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),n=R/s,r=U/s),this.set(n,r,s,t),this}let S=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(u-_)/S,this.z=(d-h)/S,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Lh extends Ni{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t);const r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Nt(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Na(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class di extends Lh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Cl extends Nt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=sn,this.minFilter=sn,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Dh extends Nt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=sn,this.minFilter=sn,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class mr{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3];const d=s[a+0],f=s[a+1],g=s[a+2],_=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(u!==_||l!==d||c!==f||h!==g){let m=1-o;const p=l*d+c*f+h*g+u*_,S=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const T=Math.sqrt(x),A=Math.atan2(T,p*S);m=Math.sin(m*A)/T,o=Math.sin(o*A)/T}const v=o*S;if(l=l*m+d*v,c=c*m+f*v,h=h*m+g*v,u=u*m+_*v,m===1-o){const T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,a){const o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],u=s[a],d=s[a+1],f=s[a+2],g=s[a+3];return e[t]=o*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-o*f,e[t+2]=c*g+h*f+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),u=o(s/2),d=l(n/2),f=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-r*o,this._w=a*h-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,r=this._y,s=this._z,a=this._w;let o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class q{constructor(e=0,t=0,n=0){q.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Il.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Il.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),h=2*(o*t-s*r),u=2*(s*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=r+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ba.copy(this).projectOnVector(e),this.sub(Ba)}reflect(e){return this.sub(Ba.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ba=new q,Il=new mr;class gr{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ln.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ln.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=ln.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ln):ln.fromBufferAttribute(s,a),ln.applyMatrix4(e.matrixWorld),this.expandByPoint(ln);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),jr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),jr.copy(n.boundingBox)),jr.applyMatrix4(e.matrixWorld),this.union(jr)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ln),ln.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_r),Kr.subVectors(this.max,_r),Oi.subVectors(e.a,_r),Hi.subVectors(e.b,_r),zi.subVectors(e.c,_r),Xn.subVectors(Hi,Oi),qn.subVectors(zi,Hi),ui.subVectors(Oi,zi);let t=[0,-Xn.z,Xn.y,0,-qn.z,qn.y,0,-ui.z,ui.y,Xn.z,0,-Xn.x,qn.z,0,-qn.x,ui.z,0,-ui.x,-Xn.y,Xn.x,0,-qn.y,qn.x,0,-ui.y,ui.x,0];return!Oa(t,Oi,Hi,zi,Kr)||(t=[1,0,0,0,1,0,0,0,1],!Oa(t,Oi,Hi,zi,Kr))?!1:(Zr.crossVectors(Xn,qn),t=[Zr.x,Zr.y,Zr.z],Oa(t,Oi,Hi,zi,Kr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ln).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ln).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Cn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Cn=[new q,new q,new q,new q,new q,new q,new q,new q],ln=new q,jr=new gr,Oi=new q,Hi=new q,zi=new q,Xn=new q,qn=new q,ui=new q,_r=new q,Kr=new q,Zr=new q,hi=new q;function Oa(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){hi.fromArray(i,s);const o=r.x*Math.abs(hi.x)+r.y*Math.abs(hi.y)+r.z*Math.abs(hi.z),l=e.dot(hi),c=t.dot(hi),h=n.dot(hi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Uh=new gr,br=new q,Ha=new q;class za{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Uh.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;br.subVectors(e,this.center);const t=br.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(br,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ha.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(br.copy(e.center).add(Ha)),this.expandByPoint(br.copy(e.center).sub(Ha))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const In=new q,Ga=new q,Jr=new q,Yn=new q,Va=new q,Qr=new q,Wa=new q;class kh{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,In)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=In.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(In.copy(this.origin).addScaledVector(this.direction,t),In.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ga.copy(e).add(t).multiplyScalar(.5),Jr.copy(t).sub(e).normalize(),Yn.copy(this.origin).sub(Ga);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Jr),o=Yn.dot(this.direction),l=-Yn.dot(Jr),c=Yn.lengthSq(),h=Math.abs(1-a*a);let u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=s*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ga).addScaledVector(Jr,d),f}intersectSphere(e,t){In.subVectors(e.center,this.origin);const n=In.dot(this.direction),r=In.dot(In)-n*n,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,In)!==null}intersectTriangle(e,t,n,r,s){Va.subVectors(t,e),Qr.subVectors(n,e),Wa.crossVectors(Va,Qr);let a=this.direction.dot(Wa),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Yn.subVectors(this.origin,e);const l=o*this.direction.dot(Qr.crossVectors(Yn,Qr));if(l<0)return null;const c=o*this.direction.dot(Va.cross(Yn));if(c<0||l+c>a)return null;const h=-o*Yn.dot(Wa);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class yt{constructor(e,t,n,r,s,a,o,l,c,h,u,d,f,g,_,m){yt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,h,u,d,f,g,_,m)}set(e,t,n,r,s,a,o,l,c,h,u,d,f,g,_,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new yt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,r=1/Gi.setFromMatrixColumn(e,0).length(),s=1/Gi.setFromMatrixColumn(e,1).length(),a=1/Gi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){const d=a*h,f=a*u,g=o*h,_=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*h,f=l*u,g=c*h,_=c*u;t[0]=d+_*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*h,f=l*u,g=c*h,_=c*u;t[0]=d-_*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*h,f=a*u,g=o*h,_=o*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,f=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=_-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-_*u}else if(e.order==="XZY"){const d=a*l,f=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=a*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Nh,e,Fh)}lookAt(e,t,n){const r=this.elements;return Xt.subVectors(e,t),Xt.lengthSq()===0&&(Xt.z=1),Xt.normalize(),jn.crossVectors(n,Xt),jn.lengthSq()===0&&(Math.abs(n.z)===1?Xt.x+=1e-4:Xt.z+=1e-4,Xt.normalize(),jn.crossVectors(n,Xt)),jn.normalize(),es.crossVectors(Xt,jn),r[0]=jn.x,r[4]=es.x,r[8]=Xt.x,r[1]=jn.y,r[5]=es.y,r[9]=Xt.y,r[2]=jn.z,r[6]=es.z,r[10]=Xt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],S=n[3],x=n[7],v=n[11],T=n[15],A=r[0],R=r[4],U=r[8],E=r[12],M=r[1],L=r[5],k=r[9],z=r[13],K=r[2],J=r[6],Y=r[10],W=r[14],B=r[3],se=r[7],ce=r[11],ve=r[15];return s[0]=a*A+o*M+l*K+c*B,s[4]=a*R+o*L+l*J+c*se,s[8]=a*U+o*k+l*Y+c*ce,s[12]=a*E+o*z+l*W+c*ve,s[1]=h*A+u*M+d*K+f*B,s[5]=h*R+u*L+d*J+f*se,s[9]=h*U+u*k+d*Y+f*ce,s[13]=h*E+u*z+d*W+f*ve,s[2]=g*A+_*M+m*K+p*B,s[6]=g*R+_*L+m*J+p*se,s[10]=g*U+_*k+m*Y+p*ce,s[14]=g*E+_*z+m*W+p*ve,s[3]=S*A+x*M+v*K+T*B,s[7]=S*R+x*L+v*J+T*se,s[11]=S*U+x*k+v*Y+T*ce,s[15]=S*E+x*z+v*W+T*ve,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+s*l*u-r*c*u-s*o*d+n*c*d+r*o*f-n*l*f)+_*(+t*l*f-t*c*d+s*a*d-r*a*f+r*c*h-s*l*h)+m*(+t*c*u-t*o*f-s*a*u+n*a*f+s*o*h-n*c*h)+p*(-r*o*h-t*l*u+t*o*d+r*a*u-n*a*d+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],S=u*m*c-_*d*c+_*l*f-o*m*f-u*l*p+o*d*p,x=g*d*c-h*m*c-g*l*f+a*m*f+h*l*p-a*d*p,v=h*_*c-g*u*c+g*o*f-a*_*f-h*o*p+a*u*p,T=g*u*l-h*_*l-g*o*d+a*_*d+h*o*m-a*u*m,A=t*S+n*x+r*v+s*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/A;return e[0]=S*R,e[1]=(_*d*s-u*m*s-_*r*f+n*m*f+u*r*p-n*d*p)*R,e[2]=(o*m*s-_*l*s+_*r*c-n*m*c-o*r*p+n*l*p)*R,e[3]=(u*l*s-o*d*s-u*r*c+n*d*c+o*r*f-n*l*f)*R,e[4]=x*R,e[5]=(h*m*s-g*d*s+g*r*f-t*m*f-h*r*p+t*d*p)*R,e[6]=(g*l*s-a*m*s-g*r*c+t*m*c+a*r*p-t*l*p)*R,e[7]=(a*d*s-h*l*s+h*r*c-t*d*c-a*r*f+t*l*f)*R,e[8]=v*R,e[9]=(g*u*s-h*_*s-g*n*f+t*_*f+h*n*p-t*u*p)*R,e[10]=(a*_*s-g*o*s+g*n*c-t*_*c-a*n*p+t*o*p)*R,e[11]=(h*o*s-a*u*s-h*n*c+t*u*c+a*n*f-t*o*f)*R,e[12]=T*R,e[13]=(h*_*r-g*u*r+g*n*d-t*_*d-h*n*m+t*u*m)*R,e[14]=(g*o*r-a*_*r-g*n*l+t*_*l+a*n*m-t*o*m)*R,e[15]=(a*u*r-h*o*r+h*n*l-t*u*l-a*n*d+t*o*d)*R,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,u=o+o,d=s*c,f=s*h,g=s*u,_=a*h,m=a*u,p=o*u,S=l*c,x=l*h,v=l*u,T=n.x,A=n.y,R=n.z;return r[0]=(1-(_+p))*T,r[1]=(f+v)*T,r[2]=(g-x)*T,r[3]=0,r[4]=(f-v)*A,r[5]=(1-(d+p))*A,r[6]=(m+S)*A,r[7]=0,r[8]=(g+x)*R,r[9]=(m-S)*R,r[10]=(1-(d+_))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;let s=Gi.set(r[0],r[1],r[2]).length();const a=Gi.set(r[4],r[5],r[6]).length(),o=Gi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],cn.copy(this);const c=1/s,h=1/a,u=1/o;return cn.elements[0]*=c,cn.elements[1]*=c,cn.elements[2]*=c,cn.elements[4]*=h,cn.elements[5]*=h,cn.elements[6]*=h,cn.elements[8]*=u,cn.elements[9]*=u,cn.elements[10]*=u,t.setFromRotationMatrix(cn),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=An){const l=this.elements,c=2*s/(t-e),h=2*s/(n-r),u=(t+e)/(t-e),d=(n+r)/(n-r);let f,g;if(o===An)f=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===Yr)f=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=An){const l=this.elements,c=1/(t-e),h=1/(n-r),u=1/(a-s),d=(t+e)*c,f=(n+r)*h;let g,_;if(o===An)g=(a+s)*u,_=-2*u;else if(o===Yr)g=s*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Gi=new q,cn=new yt,Nh=new q(0,0,0),Fh=new q(1,1,1),jn=new q,es=new q,Xt=new q,Pl=new yt,Ll=new mr;class Pn{constructor(e=0,t=0,n=0,r=Pn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(nt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-nt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Pl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Pl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ll.setFromEuler(this),this.setFromQuaternion(Ll,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pn.DEFAULT_ORDER="XYZ";class Dl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Bh=0;const Ul=new q,Vi=new mr,Ln=new yt,ts=new q,vr=new q,Oh=new q,Hh=new mr,kl=new q(1,0,0),Nl=new q(0,1,0),Fl=new q(0,0,1),Bl={type:"added"},zh={type:"removed"},Wi={type:"childadded",child:null},$a={type:"childremoved",child:null};class Lt extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bh++}),this.uuid=hr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Lt.DEFAULT_UP.clone();const e=new q,t=new Pn,n=new mr,r=new q(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new yt},normalMatrix:{value:new Xe}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=Lt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Dl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vi.setFromAxisAngle(e,t),this.quaternion.multiply(Vi),this}rotateOnWorldAxis(e,t){return Vi.setFromAxisAngle(e,t),this.quaternion.premultiply(Vi),this}rotateX(e){return this.rotateOnAxis(kl,e)}rotateY(e){return this.rotateOnAxis(Nl,e)}rotateZ(e){return this.rotateOnAxis(Fl,e)}translateOnAxis(e,t){return Ul.copy(e).applyQuaternion(this.quaternion),this.position.add(Ul.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(kl,e)}translateY(e){return this.translateOnAxis(Nl,e)}translateZ(e){return this.translateOnAxis(Fl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ln.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ts.copy(e):ts.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ln.lookAt(vr,ts,this.up):Ln.lookAt(ts,vr,this.up),this.quaternion.setFromRotationMatrix(Ln),r&&(Ln.extractRotation(r.matrixWorld),Vi.setFromRotationMatrix(Ln),this.quaternion.premultiply(Vi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Bl),Wi.child=e,this.dispatchEvent(Wi),Wi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(zh),$a.child=e,this.dispatchEvent($a),$a.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ln.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ln.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ln),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Bl),Wi.child=e,this.dispatchEvent(Wi),Wi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,e,Oh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,Hh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}Lt.DEFAULT_UP=new q(0,1,0),Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const dn=new q,Dn=new q,Xa=new q,Un=new q,$i=new q,Xi=new q,Ol=new q,qa=new q,Ya=new q,ja=new q,Ka=new xt,Za=new xt,Ja=new xt;class un{constructor(e=new q,t=new q,n=new q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),dn.subVectors(e,t),r.cross(dn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){dn.subVectors(r,t),Dn.subVectors(n,t),Xa.subVectors(e,t);const a=dn.dot(dn),o=dn.dot(Dn),l=dn.dot(Xa),c=Dn.dot(Dn),h=Dn.dot(Xa),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return s.set(1-f-g,g,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Un)===null?!1:Un.x>=0&&Un.y>=0&&Un.x+Un.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,Un)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Un.x),l.addScaledVector(a,Un.y),l.addScaledVector(o,Un.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return Ka.setScalar(0),Za.setScalar(0),Ja.setScalar(0),Ka.fromBufferAttribute(e,t),Za.fromBufferAttribute(e,n),Ja.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Ka,s.x),a.addScaledVector(Za,s.y),a.addScaledVector(Ja,s.z),a}static isFrontFacing(e,t,n,r){return dn.subVectors(n,t),Dn.subVectors(e,t),dn.cross(Dn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return dn.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),dn.cross(Dn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(.3333333333333333)}getNormal(e){return un.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return un.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return un.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return un.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return un.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let a,o;$i.subVectors(r,n),Xi.subVectors(s,n),qa.subVectors(e,n);const l=$i.dot(qa),c=Xi.dot(qa);if(l<=0&&c<=0)return t.copy(n);Ya.subVectors(e,r);const h=$i.dot(Ya),u=Xi.dot(Ya);if(h>=0&&u<=h)return t.copy(r);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector($i,a);ja.subVectors(e,s);const f=$i.dot(ja),g=Xi.dot(ja);if(g>=0&&f<=g)return t.copy(s);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Xi,o);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Ol.subVectors(s,r),o=(u-h)/(u-h+(f-g)),t.copy(r).addScaledVector(Ol,o);const p=1/(m+_+d);return a=_*p,o=d*p,t.copy(n).addScaledVector($i,a).addScaledVector(Xi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Hl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kn={h:0,s:0,l:0},ns={h:0,s:0,l:0};function Qa(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<.16666666666666666?i+(e-i)*6*t:t<.5?e:t<.6666666666666666?i+(e-i)*6*(.6666666666666666-t):i}class Ze{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=st.workingColorSpace){if(e=Mh(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Qa(a,s,e+.3333333333333333),this.g=Qa(a,s,e),this.b=Qa(a,s,e-.3333333333333333)}return st.toWorkingColorSpace(this,r),this}setStyle(e,t=Pt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pt){const n=Hl[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Rn(e.r),this.g=Rn(e.g),this.b=Rn(e.b),this}copyLinearToSRGB(e){return this.r=Fi(e.r),this.g=Fi(e.g),this.b=Fi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pt){return st.fromWorkingColorSpace(Ft.copy(this),e),Math.round(nt(Ft.r*255,0,255))*65536+Math.round(nt(Ft.g*255,0,255))*256+Math.round(nt(Ft.b*255,0,255))}getHexString(e=Pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.fromWorkingColorSpace(Ft.copy(this),t);const n=Ft.r,r=Ft.g,s=Ft.b,a=Math.max(n,r,s),o=Math.min(n,r,s);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.fromWorkingColorSpace(Ft.copy(this),t),e.r=Ft.r,e.g=Ft.g,e.b=Ft.b,e}getStyle(e=Pt){st.fromWorkingColorSpace(Ft.copy(this),e);const t=Ft.r,n=Ft.g,r=Ft.b;return e!==Pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Kn),this.setHSL(Kn.h+e,Kn.s+t,Kn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Kn),e.getHSL(ns);const n=Ua(Kn.h,ns.h,t),r=Ua(Kn.s,ns.s,t),s=Ua(Kn.l,ns.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ft=new Ze;Ze.NAMES=Hl;let Gh=0;class xr extends Ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gh++}),this.uuid=hr(),this.name="",this.type="Material",this.blending=Ai,this.side=zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hs,this.blendDst=zs,this.blendEquation=oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=Ri,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ki,this.stencilZFail=ki,this.stencilZPass=ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ai&&(n.blending=this.blending),this.side!==zn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Hs&&(n.blendSrc=this.blendSrc),this.blendDst!==zs&&(n.blendDst=this.blendDst),this.blendEquation!==oi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ri&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ki&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ki&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ki&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Zn extends xr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=ll,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Tt=new q,is=new ut;let Vh=0;class gn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ml,this.updateRanges=[],this.gpuType=Tn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)is.fromBufferAttribute(this,t),is.applyMatrix3(e),this.setXY(t,is.x,is.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix3(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix4(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyNormalMatrix(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.transformDirection(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=fr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Vt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=fr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=fr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=fr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=fr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),n=Vt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),n=Vt(n,this.array),r=Vt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),n=Vt(n,this.array),r=Vt(r,this.array),s=Vt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ml&&(e.usage=this.usage),e}}class zl extends gn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Gl extends gn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class _n extends gn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Wh=0;const Zt=new yt,eo=new Lt,qi=new q,qt=new gr,yr=new gr,It=new q;class Jn extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wh++}),this.uuid=hr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wl(e)?Gl:zl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Xe().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Zt.makeRotationFromQuaternion(e),this.applyMatrix4(Zt),this}rotateX(e){return Zt.makeRotationX(e),this.applyMatrix4(Zt),this}rotateY(e){return Zt.makeRotationY(e),this.applyMatrix4(Zt),this}rotateZ(e){return Zt.makeRotationZ(e),this.applyMatrix4(Zt),this}translate(e,t,n){return Zt.makeTranslation(e,t,n),this.applyMatrix4(Zt),this}scale(e,t,n){return Zt.makeScale(e,t,n),this.applyMatrix4(Zt),this}lookAt(e){return eo.lookAt(e),eo.updateMatrix(),this.applyMatrix4(eo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qi).negate(),this.translate(qi.x,qi.y,qi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new _n(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];qt.setFromBufferAttribute(s),this.morphTargetsRelative?(It.addVectors(this.boundingBox.min,qt.min),this.boundingBox.expandByPoint(It),It.addVectors(this.boundingBox.max,qt.max),this.boundingBox.expandByPoint(It)):(this.boundingBox.expandByPoint(qt.min),this.boundingBox.expandByPoint(qt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new za);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){const n=this.boundingSphere.center;if(qt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];yr.setFromBufferAttribute(o),this.morphTargetsRelative?(It.addVectors(qt.min,yr.min),qt.expandByPoint(It),It.addVectors(qt.max,yr.max),qt.expandByPoint(It)):(qt.expandByPoint(yr.min),qt.expandByPoint(yr.max))}qt.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)It.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(It));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)It.fromBufferAttribute(o,c),l&&(qi.fromBufferAttribute(e,c),It.add(qi)),r=Math.max(r,n.distanceToSquared(It))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new gn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let U=0;U<n.count;U++)o[U]=new q,l[U]=new q;const c=new q,h=new q,u=new q,d=new ut,f=new ut,g=new ut,_=new q,m=new q;function p(U,E,M){c.fromBufferAttribute(n,U),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,M),d.fromBufferAttribute(s,U),f.fromBufferAttribute(s,E),g.fromBufferAttribute(s,M),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const L=1/(f.x*g.y-g.x*f.y);isFinite(L)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(L),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(L),o[U].add(_),o[E].add(_),o[M].add(_),l[U].add(m),l[E].add(m),l[M].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let U=0,E=S.length;U<E;++U){const M=S[U],L=M.start,k=M.count;for(let z=L,K=L+k;z<K;z+=3)p(e.getX(z+0),e.getX(z+1),e.getX(z+2))}const x=new q,v=new q,T=new q,A=new q;function R(U){T.fromBufferAttribute(r,U),A.copy(T);const E=o[U];x.copy(E),x.sub(T.multiplyScalar(T.dot(E))).normalize(),v.crossVectors(A,E);const L=v.dot(l[U])<0?-1:1;a.setXYZW(U,x.x,x.y,x.z,L)}for(let U=0,E=S.length;U<E;++U){const M=S[U],L=M.start,k=M.count;for(let z=L,K=L+k;z<K;z+=3)R(e.getX(z+0)),R(e.getX(z+1)),R(e.getX(z+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new gn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const r=new q,s=new q,a=new q,o=new q,l=new q,c=new q,h=new q,u=new q;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)It.fromBufferAttribute(e,t),It.normalize(),e.setXYZ(t,It.x,It.y,It.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new gn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Jn,n=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,n);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const r=e.attributes;for(const c in r){const h=r[c];this.setAttribute(c,h.clone(t))}const s=e.morphAttributes;for(const c in s){const h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Vl=new yt,fi=new kh,rs=new za,Wl=new q,ss=new q,as=new q,os=new q,to=new q,ls=new q,$l=new q,cs=new q;class Dt extends Lt{constructor(e=new Jn,t=new Zn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){ls.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],u=s[l];h!==0&&(to.fromBufferAttribute(u,e),a?ls.addScaledVector(to,h):ls.addScaledVector(to.sub(t),h))}t.add(ls)}return t}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),rs.copy(n.boundingSphere),rs.applyMatrix4(s),fi.copy(e.ray).recast(e.near),!(rs.containsPoint(fi.origin)===!1&&(fi.intersectSphere(rs,Wl)===null||fi.origin.distanceToSquared(Wl)>(e.far-e.near)**2))&&(Vl.copy(s).invert(),fi.copy(e.ray).applyMatrix4(Vl),!(n.boundingBox!==null&&fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,fi)))}_computeIntersections(e,t,n){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=a[m.materialIndex],S=Math.max(m.start,f.start),x=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let v=S,T=x;v<T;v+=3){const A=o.getX(v),R=o.getX(v+1),U=o.getX(v+2);r=ds(this,p,e,n,c,h,u,A,R,U),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const S=o.getX(m),x=o.getX(m+1),v=o.getX(m+2);r=ds(this,a,e,n,c,h,u,S,x,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=a[m.materialIndex],S=Math.max(m.start,f.start),x=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=S,T=x;v<T;v+=3){const A=v,R=v+1,U=v+2;r=ds(this,p,e,n,c,h,u,A,R,U),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const S=m,x=m+1,v=m+2;r=ds(this,a,e,n,c,h,u,S,x,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function $h(i,e,t,n,r,s,a,o){let l;if(e.side===Gt?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===zn,o),l===null)return null;cs.copy(o),cs.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(cs);return c<t.near||c>t.far?null:{distance:c,point:cs.clone(),object:i}}function ds(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,ss),i.getVertexPosition(l,as),i.getVertexPosition(c,os);const h=$h(i,e,t,n,ss,as,os,$l);if(h){const u=new q;un.getBarycoord($l,ss,as,os,u),r&&(h.uv=un.getInterpolatedAttribute(r,o,l,c,u,new ut)),s&&(h.uv1=un.getInterpolatedAttribute(s,o,l,c,u,new ut)),a&&(h.normal=un.getInterpolatedAttribute(a,o,l,c,u,new q),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new q,materialIndex:0};un.getNormal(ss,as,os,d.normal),h.face=d,h.barycoord=u}return h}class Sr extends Jn{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,r,a,2),g("x","z","y",1,-1,e,n,-t,r,a,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new _n(c,3)),this.setAttribute("normal",new _n(h,3)),this.setAttribute("uv",new _n(u,2));function g(_,m,p,S,x,v,T,A,R,U,E){const M=v/R,L=T/U,k=v/2,z=T/2,K=A/2,J=R+1,Y=U+1;let W=0,B=0;const se=new q;for(let ce=0;ce<Y;ce++){const ve=ce*L-z;for(let Be=0;Be<J;Be++){const Je=Be*M-k;se[_]=Je*S,se[m]=ve*x,se[p]=K,c.push(se.x,se.y,se.z),se[_]=0,se[m]=0,se[p]=A>0?1:-1,h.push(se.x,se.y,se.z),u.push(Be/R),u.push(1-ce/U),W+=1}}for(let ce=0;ce<U;ce++)for(let ve=0;ve<R;ve++){const Be=d+ve+J*ce,Je=d+ve+J*(ce+1),ee=d+(ve+1)+J*(ce+1),le=d+(ve+1)+J*ce;l.push(Be,Je,le),l.push(Je,ee,le),B+=6}o.addGroup(f,B,E),f+=B,d+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Yi(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Ht(i){const e={};for(let t=0;t<i.length;t++){const n=Yi(i[t]);for(const r in n)e[r]=n[r]}return e}function Xh(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Xl(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}const qh={clone:Yi,merge:Ht};var Yh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qn extends xr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yh,this.fragmentShader=jh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Yi(e.uniforms),this.uniformsGroups=Xh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class ql extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=An}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ei=new q,Yl=new ut,jl=new ut;class Jt extends ql{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Da*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(La*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Da*2*Math.atan(Math.tan(La*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ei.x,ei.y).multiplyScalar(-e/ei.z),ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ei.x,ei.y).multiplyScalar(-e/ei.z)}getViewSize(e,t){return this.getViewBounds(e,Yl,jl),t.subVectors(jl,Yl)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(La*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ji=-90,Ki=1;class Kh extends Lt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Jt(ji,Ki,e,t);r.layers=this.layers,this.add(r);const s=new Jt(ji,Ki,e,t);s.layers=this.layers,this.add(s);const a=new Jt(ji,Ki,e,t);a.layers=this.layers,this.add(a);const o=new Jt(ji,Ki,e,t);o.layers=this.layers,this.add(o);const l=new Jt(ji,Ki,e,t);l.layers=this.layers,this.add(l);const c=new Jt(ji,Ki,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===An)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Yr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Kl extends Nt{constructor(e,t,n,r,s,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Ci,super(e,t,n,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Zh extends di{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Kl(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:an}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Sr(5,5,5),s=new Qn({name:"CubemapFromEquirect",uniforms:Yi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gt,blending:Gn});s.uniforms.tEquirect.value=t;const a=new Dt(r,s),o=t.minFilter;return t.minFilter===Wn&&(t.minFilter=an),new Kh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}}class ti extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Jh={type:"move"};class no{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ti,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ti,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ti,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Jh)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new ti;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class io{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ze(e),this.density=t}clone(){return new io(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Qh extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const ro=new q,ef=new q,tf=new Xe;class pi{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=ro.subVectors(n,t).cross(ef.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(ro),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||tf.getNormalMatrix(e),r=this.coplanarPoint(ro).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const mi=new za,us=new q;class so{constructor(e=new pi,t=new pi,n=new pi,r=new pi,s=new pi,a=new pi){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=An){const n=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],h=r[5],u=r[6],d=r[7],f=r[8],g=r[9],_=r[10],m=r[11],p=r[12],S=r[13],x=r[14],v=r[15];if(n[0].setComponents(l-s,d-c,m-f,v-p).normalize(),n[1].setComponents(l+s,d+c,m+f,v+p).normalize(),n[2].setComponents(l+a,d+h,m+g,v+S).normalize(),n[3].setComponents(l-a,d-h,m-g,v-S).normalize(),n[4].setComponents(l-o,d-u,m-_,v-x).normalize(),t===An)n[5].setComponents(l+o,d+u,m+_,v+x).normalize();else if(t===Yr)n[5].setComponents(o,u,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),mi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),mi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(mi)}intersectsSprite(e){return mi.center.set(0,0,0),mi.radius=.7071067811865476,mi.applyMatrix4(e.matrixWorld),this.intersectsSphere(mi)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(us.x=r.normal.x>0?e.max.x:e.min.x,us.y=r.normal.y>0?e.max.y:e.min.y,us.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(us)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class hs extends Nt{constructor(e,t,n,r,s,a,o,l,c){super(e,t,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Zl extends Nt{constructor(e,t,n,r,s,a,o,l,c,h=Li){if(h!==Li&&h!==Di)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Li&&(n=li),n===void 0&&h===Di&&(n=Pi),super(null,r,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:sn,this.minFilter=l!==void 0?l:sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Na(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class kn extends Jn{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,u=e/o,d=t/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const S=p*d-a;for(let x=0;x<c;x++){const v=x*u-s;g.push(v,-S,0),_.push(0,0,1),m.push(x/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<o;S++){const x=S+c*p,v=S+c*(p+1),T=S+1+c*(p+1),A=S+1+c*p;f.push(x,v,A),f.push(v,T,A)}this.setIndex(f),this.setAttribute("position",new _n(g,3)),this.setAttribute("normal",new _n(_,3)),this.setAttribute("uv",new _n(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kn(e.width,e.height,e.widthSegments,e.heightSegments)}}class fs extends Jn{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new q,d=new q,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const S=[],x=p/n;let v=0;p===0&&a===0?v=.5/t:p===n&&l===Math.PI&&(v=-.5/t);for(let T=0;T<=t;T++){const A=T/t;u.x=-e*Math.cos(r+A*s)*Math.sin(a+x*o),u.y=e*Math.cos(a+x*o),u.z=e*Math.sin(r+A*s)*Math.sin(a+x*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(A+v,1-x),S.push(c++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<t;S++){const x=h[p][S+1],v=h[p][S],T=h[p+1][S],A=h[p+1][S+1];(p!==0||a>0)&&f.push(x,v,A),(p!==n-1||l<Math.PI)&&f.push(v,T,A)}this.setIndex(f),this.setAttribute("position",new _n(g,3)),this.setAttribute("normal",new _n(_,3)),this.setAttribute("uv",new _n(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fs(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class nf extends xr{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ze(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}}class rf extends xr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class sf extends xr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Jl={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class af{constructor(e,t,n){const r=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}}const of=new af;class ao{constructor(e){this.manager=e!==void 0?e:of,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}ao.DEFAULT_MATERIAL_NAME="__DEFAULT";class lf extends ao{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=Jl.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a;const o=pr("img");function l(){h(),Jl.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(u){h(),r&&r(u),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}}class cf extends ao{constructor(e){super(e)}load(e,t,n,r){const s=new Nt,a=new lf(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}}class Ql extends Lt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class df extends Ql{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const oo=new yt,ec=new q,tc=new q;class uf{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.map=null,this.mapPass=null,this.matrix=new yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new so,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;ec.setFromMatrixPosition(e.matrixWorld),t.position.copy(ec),tc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(tc),t.updateMatrixWorld(),oo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(oo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(oo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class nc extends ql{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class hf extends uf{constructor(){super(new nc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ic extends Ql{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new hf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class ff extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}function rc(i,e,t,n){const r=pf(n);switch(t){case pl:return i*e;case gl:return i*e;case _l:return i*e*2;case bl:return i*e/r.components*r.byteLength;case ia:return i*e/r.components*r.byteLength;case vl:return i*e*2/r.components*r.byteLength;case ra:return i*e*2/r.components*r.byteLength;case ml:return i*e*3/r.components*r.byteLength;case on:return i*e*4/r.components*r.byteLength;case sa:return i*e*4/r.components*r.byteLength;case Gr:case Vr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Wr:case $r:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case oa:case ca:return Math.max(i,16)*Math.max(e,8)/4;case aa:case la:return Math.max(i,8)*Math.max(e,8)/2;case da:case ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case pa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ma:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ga:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case _a:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ba:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case va:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case xa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ya:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Sa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ma:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ea:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case wa:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ta:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Xr:case Aa:case Ra:return Math.ceil(i/4)*Math.ceil(e/4)*16;case xl:case Ca:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ia:case Pa:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function pf(i){switch(i){case wn:case ul:return{byteLength:1,components:1};case dr:case hl:case ur:return{byteLength:2,components:1};case ta:case na:return{byteLength:2,components:4};case li:case ea:case Tn:return{byteLength:4,components:1};case fl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Os}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Os);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function sc(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function mf(i){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const _=u[f];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var gf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_f=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,bf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Mf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ef=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,wf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Af=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rf=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Cf=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,If=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Pf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Lf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Df=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Uf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Nf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ff=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Bf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Of=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Hf=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,zf=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Gf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$f=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xf="gl_FragColor = linearToOutputTexel( gl_FragColor );",qf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,jf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Kf=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Zf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Qf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ep=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,np=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ip=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,rp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ap=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,op=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,lp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,cp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,up=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,pp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,mp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,gp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,_p=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ep=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,wp=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ap=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ip=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Lp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Up=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Np=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Bp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Op=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,$p=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Jp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Qp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,e0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,t0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,n0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,i0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,r0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,s0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,a0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,o0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,l0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,c0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,d0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,u0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,h0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,f0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,p0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ye={alphahash_fragment:gf,alphahash_pars_fragment:_f,alphamap_fragment:bf,alphamap_pars_fragment:vf,alphatest_fragment:xf,alphatest_pars_fragment:yf,aomap_fragment:Sf,aomap_pars_fragment:Mf,batching_pars_vertex:Ef,batching_vertex:wf,begin_vertex:Tf,beginnormal_vertex:Af,bsdfs:Rf,iridescence_fragment:Cf,bumpmap_pars_fragment:If,clipping_planes_fragment:Pf,clipping_planes_pars_fragment:Lf,clipping_planes_pars_vertex:Df,clipping_planes_vertex:Uf,color_fragment:kf,color_pars_fragment:Nf,color_pars_vertex:Ff,color_vertex:Bf,common:Of,cube_uv_reflection_fragment:Hf,defaultnormal_vertex:zf,displacementmap_pars_vertex:Gf,displacementmap_vertex:Vf,emissivemap_fragment:Wf,emissivemap_pars_fragment:$f,colorspace_fragment:Xf,colorspace_pars_fragment:qf,envmap_fragment:Yf,envmap_common_pars_fragment:jf,envmap_pars_fragment:Kf,envmap_pars_vertex:Zf,envmap_physical_pars_fragment:lp,envmap_vertex:Jf,fog_vertex:Qf,fog_pars_vertex:ep,fog_fragment:tp,fog_pars_fragment:np,gradientmap_pars_fragment:ip,lightmap_pars_fragment:rp,lights_lambert_fragment:sp,lights_lambert_pars_fragment:ap,lights_pars_begin:op,lights_toon_fragment:cp,lights_toon_pars_fragment:dp,lights_phong_fragment:up,lights_phong_pars_fragment:hp,lights_physical_fragment:fp,lights_physical_pars_fragment:pp,lights_fragment_begin:mp,lights_fragment_maps:gp,lights_fragment_end:_p,logdepthbuf_fragment:bp,logdepthbuf_pars_fragment:vp,logdepthbuf_pars_vertex:xp,logdepthbuf_vertex:yp,map_fragment:Sp,map_pars_fragment:Mp,map_particle_fragment:Ep,map_particle_pars_fragment:wp,metalnessmap_fragment:Tp,metalnessmap_pars_fragment:Ap,morphinstance_vertex:Rp,morphcolor_vertex:Cp,morphnormal_vertex:Ip,morphtarget_pars_vertex:Pp,morphtarget_vertex:Lp,normal_fragment_begin:Dp,normal_fragment_maps:Up,normal_pars_fragment:kp,normal_pars_vertex:Np,normal_vertex:Fp,normalmap_pars_fragment:Bp,clearcoat_normal_fragment_begin:Op,clearcoat_normal_fragment_maps:Hp,clearcoat_pars_fragment:zp,iridescence_pars_fragment:Gp,opaque_fragment:Vp,packing:Wp,premultiplied_alpha_fragment:$p,project_vertex:Xp,dithering_fragment:qp,dithering_pars_fragment:Yp,roughnessmap_fragment:jp,roughnessmap_pars_fragment:Kp,shadowmap_pars_fragment:Zp,shadowmap_pars_vertex:Jp,shadowmap_vertex:Qp,shadowmask_pars_fragment:e0,skinbase_vertex:t0,skinning_pars_vertex:n0,skinning_vertex:i0,skinnormal_vertex:r0,specularmap_fragment:s0,specularmap_pars_fragment:a0,tonemapping_fragment:o0,tonemapping_pars_fragment:l0,transmission_fragment:c0,transmission_pars_fragment:d0,uv_pars_fragment:u0,uv_pars_vertex:h0,uv_vertex:f0,worldpos_vertex:p0,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distanceRGBA_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},ue={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},bn={basic:{uniforms:Ht([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:Ht([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Ze(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:Ht([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:Ht([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:Ht([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new Ze(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:Ht([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:Ht([ue.points,ue.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:Ht([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:Ht([ue.common,ue.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:Ht([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:Ht([ue.sprite,ue.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:Ht([ue.common,ue.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:Ht([ue.lights,ue.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};bn.physical={uniforms:Ht([bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};const ps={r:0,b:0,g:0},gi=new Pn,m0=new yt;function g0(i,e,t,n,r,s,a){const o=new Ze(0);let l=s===!0?0:1,c,h,u=null,d=0,f=null;function g(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?t:e).get(v)),v}function _(x){let v=!1;const T=g(x);T===null?p(o,l):T&&T.isColor&&(p(T,1),v=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(x,v){const T=g(v);T&&(T.isCubeTexture||T.mapping===Hr)?(h===void 0&&(h=new Dt(new Sr(1,1,1),new Qn({name:"BackgroundCubeMaterial",uniforms:Yi(bn.backgroundCube.uniforms),vertexShader:bn.backgroundCube.vertexShader,fragmentShader:bn.backgroundCube.fragmentShader,side:Gt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,R,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),gi.copy(v.backgroundRotation),gi.x*=-1,gi.y*=-1,gi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(gi.y*=-1,gi.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(m0.makeRotationFromEuler(gi)),h.material.toneMapped=st.getTransfer(T.colorSpace)!==pt,(u!==T||d!==T.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=T,d=T.version,f=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new Dt(new kn(2,2),new Qn({name:"BackgroundMaterial",uniforms:Yi(bn.background.uniforms),vertexShader:bn.background.vertexShader,fragmentShader:bn.background.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=st.getTransfer(T.colorSpace)!==pt,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||d!==T.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=T,d=T.version,f=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,v){x.getRGB(ps,Xl(i)),n.buffers.color.setClear(ps.r,ps.g,ps.b,v,a)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,v=1){o.set(x),l=v,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(o,l)},render:_,addToRenderList:m,dispose:S}}function _0(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null);let s=r,a=!1;function o(M,L,k,z,K){let J=!1;const Y=u(z,k,L);s!==Y&&(s=Y,c(s.object)),J=f(M,z,k,K),J&&g(M,z,k,K),K!==null&&e.update(K,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,v(M,L,k,z),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,L,k){const z=k.wireframe===!0;let K=n[M.id];K===void 0&&(K={},n[M.id]=K);let J=K[L.id];J===void 0&&(J={},K[L.id]=J);let Y=J[z];return Y===void 0&&(Y=d(l()),J[z]=Y),Y}function d(M){const L=[],k=[],z=[];for(let K=0;K<t;K++)L[K]=0,k[K]=0,z[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:k,attributeDivisors:z,object:M,attributes:{},index:null}}function f(M,L,k,z){const K=s.attributes,J=L.attributes;let Y=0;const W=k.getAttributes();for(const B in W)if(W[B].location>=0){const ce=K[B];let ve=J[B];if(ve===void 0&&(B==="instanceMatrix"&&M.instanceMatrix&&(ve=M.instanceMatrix),B==="instanceColor"&&M.instanceColor&&(ve=M.instanceColor)),ce===void 0||ce.attribute!==ve||ve&&ce.data!==ve.data)return!0;Y++}return s.attributesNum!==Y||s.index!==z}function g(M,L,k,z){const K={},J=L.attributes;let Y=0;const W=k.getAttributes();for(const B in W)if(W[B].location>=0){let ce=J[B];ce===void 0&&(B==="instanceMatrix"&&M.instanceMatrix&&(ce=M.instanceMatrix),B==="instanceColor"&&M.instanceColor&&(ce=M.instanceColor));const ve={};ve.attribute=ce,ce&&ce.data&&(ve.data=ce.data),K[B]=ve,Y++}s.attributes=K,s.attributesNum=Y,s.index=z}function _(){const M=s.newAttributes;for(let L=0,k=M.length;L<k;L++)M[L]=0}function m(M){p(M,0)}function p(M,L){const k=s.newAttributes,z=s.enabledAttributes,K=s.attributeDivisors;k[M]=1,z[M]===0&&(i.enableVertexAttribArray(M),z[M]=1),K[M]!==L&&(i.vertexAttribDivisor(M,L),K[M]=L)}function S(){const M=s.newAttributes,L=s.enabledAttributes;for(let k=0,z=L.length;k<z;k++)L[k]!==M[k]&&(i.disableVertexAttribArray(k),L[k]=0)}function x(M,L,k,z,K,J,Y){Y===!0?i.vertexAttribIPointer(M,L,k,K,J):i.vertexAttribPointer(M,L,k,z,K,J)}function v(M,L,k,z){_();const K=z.attributes,J=k.getAttributes(),Y=L.defaultAttributeValues;for(const W in J){const B=J[W];if(B.location>=0){let se=K[W];if(se===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(se=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(se=M.instanceColor)),se!==void 0){const ce=se.normalized,ve=se.itemSize,Be=e.get(se);if(Be===void 0)continue;const Je=Be.buffer,ee=Be.type,le=Be.bytesPerElement,xe=ee===i.INT||ee===i.UNSIGNED_INT||se.gpuType===ea;if(se.isInterleavedBufferAttribute){const he=se.data,Le=he.stride,et=se.offset;if(he.isInstancedInterleavedBuffer){for(let Ne=0;Ne<B.locationSize;Ne++)p(B.location+Ne,he.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Ne=0;Ne<B.locationSize;Ne++)m(B.location+Ne);i.bindBuffer(i.ARRAY_BUFFER,Je);for(let Ne=0;Ne<B.locationSize;Ne++)x(B.location+Ne,ve/B.locationSize,ee,ce,Le*le,(et+ve/B.locationSize*Ne)*le,xe)}else{if(se.isInstancedBufferAttribute){for(let he=0;he<B.locationSize;he++)p(B.location+he,se.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let he=0;he<B.locationSize;he++)m(B.location+he);i.bindBuffer(i.ARRAY_BUFFER,Je);for(let he=0;he<B.locationSize;he++)x(B.location+he,ve/B.locationSize,ee,ce,ve*le,ve/B.locationSize*he*le,xe)}}else if(Y!==void 0){const ce=Y[W];if(ce!==void 0)switch(ce.length){case 2:i.vertexAttrib2fv(B.location,ce);break;case 3:i.vertexAttrib3fv(B.location,ce);break;case 4:i.vertexAttrib4fv(B.location,ce);break;default:i.vertexAttrib1fv(B.location,ce)}}}}S()}function T(){U();for(const M in n){const L=n[M];for(const k in L){const z=L[k];for(const K in z)h(z[K].object),delete z[K];delete L[k]}delete n[M]}}function A(M){if(n[M.id]===void 0)return;const L=n[M.id];for(const k in L){const z=L[k];for(const K in z)h(z[K].object),delete z[K];delete L[k]}delete n[M.id]}function R(M){for(const L in n){const k=n[L];if(k[M.id]===void 0)continue;const z=k[M.id];for(const K in z)h(z[K].object),delete z[K];delete k[M.id]}}function U(){E(),a=!0,s!==r&&(s=r,c(s.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:U,resetDefaultState:E,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:S}}function b0(i,e,t){let n;function r(c){n=c}function s(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function v0(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(R){return!(R!==on&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const U=R===ur&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==wn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Tn&&!U)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:T,maxSamples:A}}function x0(i){const e=this;let t=null,n=0,r=!1,s=!1;const a=new pi,o=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||r;return r=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!r||g===null||g.length===0||s&&!m)s?h(null):c();else{const S=s?0:n,x=S*4;let v=p.clippingState||null;l.value=v,v=h(g,d,x,f);for(let T=0;T!==x;++T)v[T]=t[T];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=f+_*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,v=f;x!==_;++x,v+=4)a.copy(u[x]).applyMatrix4(S,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function y0(i){let e=new WeakMap;function t(a,o){return o===js?a.mapping=Ci:o===Ks&&(a.mapping=Ii),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===js||o===Ks)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Zh(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const Zi=4,ac=[.125,.215,.35,.446,.526,.582],_i=20,lo=new nc,oc=new Ze;let co=null,uo=0,ho=0,fo=!1;const bi=(1+Math.sqrt(5))/2,Ji=1/bi,lc=[new q(-bi,Ji,0),new q(bi,Ji,0),new q(-Ji,0,bi),new q(Ji,0,bi),new q(0,bi,-Ji),new q(0,bi,Ji),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)],S0=new q;class cc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){const{size:a=256,position:o=S0}=s;co=this._renderer.getRenderTarget(),uo=this._renderer.getActiveCubeFace(),ho=this._renderer.getActiveMipmapLevel(),fo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(co,uo,ho),this._renderer.xr.enabled=fo,e.scissorTest=!1,ms(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ci||e.mapping===Ii?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),co=this._renderer.getRenderTarget(),uo=this._renderer.getActiveCubeFace(),ho=this._renderer.getActiveMipmapLevel(),fo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:an,minFilter:an,generateMipmaps:!1,type:ur,format:on,colorSpace:Ui,depthBuffer:!1},r=dc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=dc(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=M0(s)),this._blurMaterial=E0(s,e,t)}return r}_compileMaterial(e){const t=new Dt(this._lodPlanes[0],e);this._renderer.compile(t,lo)}_sceneToCubeUV(e,t,n,r,s){const l=new Jt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(oc),u.toneMapping=Vn,u.autoClear=!1;const g=new Zn({name:"PMREM.Background",side:Gt,depthWrite:!1,depthTest:!1}),_=new Dt(new Sr,g);let m=!1;const p=e.background;p?p.isColor&&(g.color.copy(p),e.background=null,m=!0):(g.color.copy(oc),m=!0);for(let S=0;S<6;S++){const x=S%3;x===0?(l.up.set(0,c[S],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[S],s.y,s.z)):x===1?(l.up.set(0,0,c[S]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[S],s.z)):(l.up.set(0,c[S],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[S]));const v=this._cubeSize;ms(r,x*v,S>2?v:0,v,v),u.setRenderTarget(r),m&&u.render(_,l),u.render(e,l)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=p}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===Ci||e.mapping===Ii;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=hc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=uc());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new Dt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;ms(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,lo)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=lc[(r-s-1)%lc.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Dt(this._lodPlanes[r],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*_i-1),_=s/g,m=isFinite(s)?1+Math.floor(h*_):_i;m>_i&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${_i}`);const p=[];let S=0;for(let R=0;R<_i;++R){const U=R/_,E=Math.exp(-U*U/2);p.push(E),R===0?S+=E:R<m&&(S+=2*E)}for(let R=0;R<p.length;R++)p[R]=p[R]/S;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-n;const v=this._sizeLods[r],T=3*v*(r>x-Zi?r-x+Zi:0),A=4*(this._cubeSize-v);ms(t,T,A,3*v,2*v),l.setRenderTarget(t),l.render(u,lo)}}function M0(i){const e=[],t=[],n=[];let r=i;const s=i-Zi+1+ac.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);t.push(o);let l=1/o;a>i-Zi?l=ac[a-i+Zi-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,S=new Float32Array(_*g*f),x=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let A=0;A<f;A++){const R=A%3*2/3-1,U=A>2?0:-1,E=[R,U,0,R+2/3,U,0,R+2/3,U+1,0,R,U,0,R+2/3,U+1,0,R,U+1,0];S.set(E,_*g*A),x.set(d,m*g*A);const M=[A,A,A,A,A,A];v.set(M,p*g*A)}const T=new Jn;T.setAttribute("position",new gn(S,_)),T.setAttribute("uv",new gn(x,m)),T.setAttribute("faceIndex",new gn(v,p)),e.push(T),r>Zi&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function dc(i,e,t){const n=new di(i,e,t);return n.texture.mapping=Hr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ms(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function E0(i,e,t){const n=new Float32Array(_i),r=new q(0,1,0);return new Qn({name:"SphericalGaussianBlur",defines:{n:_i,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:po(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function uc(){return new Qn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:po(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function hc(){return new Qn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:po(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function po(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function w0(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===js||l===Ks,h=l===Ci||l===Ii;if(c||h){let u=e.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new cc(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&r(f)?(t===null&&(t=new cc(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function r(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function T0(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&ci("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function A0(i,e,t,n){const r={},s=new WeakMap;function a(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete r[d.id];const f=s.get(d);f&&(e.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return r[d.id]===!0||(d.addEventListener("dispose",a),r[d.id]=!0,t.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)e.update(d[f],i.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,g=u.attributes.position;let _=0;if(f!==null){const S=f.array;_=f.version;for(let x=0,v=S.length;x<v;x+=3){const T=S[x+0],A=S[x+1],R=S[x+2];d.push(T,A,A,R,R,T)}}else if(g!==void 0){const S=g.array;_=g.version;for(let x=0,v=S.length/3-1;x<v;x+=3){const T=x+0,A=x+1,R=x+2;d.push(T,A,A,R,R,T)}}else return;const m=new(wl(d)?Gl:zl)(d,1);m.version=_;const p=s.get(u);p&&e.remove(p),s.set(u,m)}function h(u){const d=s.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function R0(i,e,t){let n;function r(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,s,d*a),t.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,s,d*a,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function u(d,f,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,_,0,g);let p=0;for(let S=0;S<g;S++)p+=f[S]*_[S];t.update(p,n,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function C0(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function I0(i,e,t){const n=new WeakMap,r=new xt;function s(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let E=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let x=0;f===!0&&(x=1),g===!0&&(x=2),_===!0&&(x=3);let v=o.attributes.position.count*x,T=1;v>e.maxTextureSize&&(T=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);const A=new Float32Array(v*T*4*u),R=new Cl(A,v,T,u);R.type=Tn,R.needsUpdate=!0;const U=x*4;for(let M=0;M<u;M++){const L=m[M],k=p[M],z=S[M],K=v*T*4*M;for(let J=0;J<L.count;J++){const Y=J*U;f===!0&&(r.fromBufferAttribute(L,J),A[K+Y+0]=r.x,A[K+Y+1]=r.y,A[K+Y+2]=r.z,A[K+Y+3]=0),g===!0&&(r.fromBufferAttribute(k,J),A[K+Y+4]=r.x,A[K+Y+5]=r.y,A[K+Y+6]=r.z,A[K+Y+7]=0),_===!0&&(r.fromBufferAttribute(z,J),A[K+Y+8]=r.x,A[K+Y+9]=r.y,A[K+Y+10]=r.z,A[K+Y+11]=z.itemSize===4?r.w:1)}}d={count:u,texture:R,size:new ut(v,T)},n.set(o,d),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];const g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function P0(i,e,t,n){let r=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,u=e.get(l,h);if(r.get(u)!==c&&(e.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return u}function a(){r=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}const fc=new Nt,pc=new Zl(1,1),mc=new Cl,gc=new Dh,_c=new Kl,bc=[],vc=[],xc=new Float32Array(16),yc=new Float32Array(9),Sc=new Float32Array(4);function Qi(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=bc[r];if(s===void 0&&(s=new Float32Array(r),bc[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function Rt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ct(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function gs(i,e){let t=vc[e];t===void 0&&(t=new Int32Array(e),vc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function L0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function D0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2fv(this.addr,e),Ct(t,e)}}function U0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Rt(t,e))return;i.uniform3fv(this.addr,e),Ct(t,e)}}function k0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4fv(this.addr,e),Ct(t,e)}}function N0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;Sc.set(n),i.uniformMatrix2fv(this.addr,!1,Sc),Ct(t,n)}}function F0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;yc.set(n),i.uniformMatrix3fv(this.addr,!1,yc),Ct(t,n)}}function B0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;xc.set(n),i.uniformMatrix4fv(this.addr,!1,xc),Ct(t,n)}}function O0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function H0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2iv(this.addr,e),Ct(t,e)}}function z0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;i.uniform3iv(this.addr,e),Ct(t,e)}}function G0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4iv(this.addr,e),Ct(t,e)}}function V0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function W0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2uiv(this.addr,e),Ct(t,e)}}function $0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;i.uniform3uiv(this.addr,e),Ct(t,e)}}function X0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4uiv(this.addr,e),Ct(t,e)}}function q0(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(pc.compareFunction=Sl,s=pc):s=fc,t.setTexture2D(e||s,r)}function Y0(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||gc,r)}function j0(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||_c,r)}function K0(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||mc,r)}function Z0(i){switch(i){case 5126:return L0;case 35664:return D0;case 35665:return U0;case 35666:return k0;case 35674:return N0;case 35675:return F0;case 35676:return B0;case 5124:case 35670:return O0;case 35667:case 35671:return H0;case 35668:case 35672:return z0;case 35669:case 35673:return G0;case 5125:return V0;case 36294:return W0;case 36295:return $0;case 36296:return X0;case 35678:case 36198:case 36298:case 36306:case 35682:return q0;case 35679:case 36299:case 36307:return Y0;case 35680:case 36300:case 36308:case 36293:return j0;case 36289:case 36303:case 36311:case 36292:return K0}}function J0(i,e){i.uniform1fv(this.addr,e)}function Q0(i,e){const t=Qi(e,this.size,2);i.uniform2fv(this.addr,t)}function em(i,e){const t=Qi(e,this.size,3);i.uniform3fv(this.addr,t)}function tm(i,e){const t=Qi(e,this.size,4);i.uniform4fv(this.addr,t)}function nm(i,e){const t=Qi(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function im(i,e){const t=Qi(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function rm(i,e){const t=Qi(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function sm(i,e){i.uniform1iv(this.addr,e)}function am(i,e){i.uniform2iv(this.addr,e)}function om(i,e){i.uniform3iv(this.addr,e)}function lm(i,e){i.uniform4iv(this.addr,e)}function cm(i,e){i.uniform1uiv(this.addr,e)}function dm(i,e){i.uniform2uiv(this.addr,e)}function um(i,e){i.uniform3uiv(this.addr,e)}function hm(i,e){i.uniform4uiv(this.addr,e)}function fm(i,e,t){const n=this.cache,r=e.length,s=gs(t,r);Rt(n,s)||(i.uniform1iv(this.addr,s),Ct(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||fc,s[a])}function pm(i,e,t){const n=this.cache,r=e.length,s=gs(t,r);Rt(n,s)||(i.uniform1iv(this.addr,s),Ct(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||gc,s[a])}function mm(i,e,t){const n=this.cache,r=e.length,s=gs(t,r);Rt(n,s)||(i.uniform1iv(this.addr,s),Ct(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||_c,s[a])}function gm(i,e,t){const n=this.cache,r=e.length,s=gs(t,r);Rt(n,s)||(i.uniform1iv(this.addr,s),Ct(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||mc,s[a])}function _m(i){switch(i){case 5126:return J0;case 35664:return Q0;case 35665:return em;case 35666:return tm;case 35674:return nm;case 35675:return im;case 35676:return rm;case 5124:case 35670:return sm;case 35667:case 35671:return am;case 35668:case 35672:return om;case 35669:case 35673:return lm;case 5125:return cm;case 36294:return dm;case 36295:return um;case 36296:return hm;case 35678:case 36198:case 36298:case 36306:case 35682:return fm;case 35679:case 36299:case 36307:return pm;case 35680:case 36300:case 36308:case 36293:return mm;case 36289:case 36303:case 36311:case 36292:return gm}}class bm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Z0(t.type)}}class vm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_m(t.type)}}class xm{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],n)}}}const mo=/(\w+)(\])?(\[|\.)?/g;function Mc(i,e){i.seq.push(e),i.map[e.id]=e}function ym(i,e,t){const n=i.name,r=n.length;for(mo.lastIndex=0;;){const s=mo.exec(n),a=mo.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Mc(t,c===void 0?new bm(o,i,e):new vm(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new xm(o),Mc(t,u)),t=u}}}class _s{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);ym(s,a,this)}}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&n.push(a)}return n}}function Ec(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Sm=37297;let Mm=0;function Em(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const wc=new Xe;function wm(i){st._getMatrix(wc,st.workingColorSpace,i);const e=`mat3( ${wc.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(i)){case qr:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Tc(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+Em(i.getShaderSource(e),a)}else return r}function Tm(i,e){const t=wm(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Am(i,e){let t;switch(e){case sh:t="Linear";break;case ah:t="Reinhard";break;case oh:t="Cineon";break;case cl:t="ACESFilmic";break;case ch:t="AgX";break;case dh:t="Neutral";break;case lh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const bs=new q;function Rm(){st.getLuminanceCoefficients(bs);const i=bs.x.toFixed(4),e=bs.y.toFixed(4),t=bs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mr).join(`
`)}function Im(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Pm(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),a=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Mr(i){return i!==""}function Ac(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Rc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Lm=/^[ \t]*#include +<([\w\d./]+)>/gm;function go(i){return i.replace(Lm,Um)}const Dm=new Map;function Um(i,e){let t=Ye[e];if(t===void 0){const n=Dm.get(e);if(n!==void 0)t=Ye[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return go(t)}const km=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cc(i){return i.replace(km,Nm)}function Nm(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Ic(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Fm(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===rl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===sl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Mn&&(e="SHADOWMAP_TYPE_VSM"),e}function Bm(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ci:case Ii:e="ENVMAP_TYPE_CUBE";break;case Hr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Om(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ii:e="ENVMAP_MODE_REFRACTION";break}return e}function Hm(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ll:e="ENVMAP_BLENDING_MULTIPLY";break;case ih:e="ENVMAP_BLENDING_MIX";break;case rh:e="ENVMAP_BLENDING_ADD";break}return e}function zm(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Gm(i,e,t,n){const r=i.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Fm(t),c=Bm(t),h=Om(t),u=Hm(t),d=zm(t),f=Cm(t),g=Im(s),_=r.createProgram();let m,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Mr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Mr).join(`
`),p.length>0&&(p+=`
`)):(m=[Ic(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mr).join(`
`),p=[Ic(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vn?"#define TONE_MAPPING":"",t.toneMapping!==Vn?Ye.tonemapping_pars_fragment:"",t.toneMapping!==Vn?Am("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,Tm("linearToOutputTexel",t.outputColorSpace),Rm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Mr).join(`
`)),a=go(a),a=Ac(a,t),a=Rc(a,t),o=go(o),o=Ac(o,t),o=Rc(o,t),a=Cc(a),o=Cc(o),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===El?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===El?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=S+m+a,v=S+p+o,T=Ec(r,r.VERTEX_SHADER,x),A=Ec(r,r.FRAGMENT_SHADER,v);r.attachShader(_,T),r.attachShader(_,A),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function R(L){if(i.debug.checkShaderErrors){const k=r.getProgramInfoLog(_).trim(),z=r.getShaderInfoLog(T).trim(),K=r.getShaderInfoLog(A).trim();let J=!0,Y=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,T,A);else{const W=Tc(r,T,"vertex"),B=Tc(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+k+`
`+W+`
`+B)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(z===""||K==="")&&(Y=!1);Y&&(L.diagnostics={runnable:J,programLog:k,vertexShader:{log:z,prefix:m},fragmentShader:{log:K,prefix:p}})}r.deleteShader(T),r.deleteShader(A),U=new _s(r,_),E=Pm(r,_)}let U;this.getUniforms=function(){return U===void 0&&R(this),U};let E;this.getAttributes=function(){return E===void 0&&R(this),E};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(_,Sm)),M},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Mm++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=A,this}let Vm=0;class Wm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new $m(e),t.set(e,n)),n}}class $m{constructor(e){this.id=Vm++,this.code=e,this.usedTimes=0}}function Xm(i,e,t,n,r,s,a){const o=new Dl,l=new Wm,c=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures;let f=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return c.add(E),E===0?"uv":`uv${E}`}function m(E,M,L,k,z){const K=k.fog,J=z.geometry,Y=E.isMeshStandardMaterial?k.environment:null,W=(E.isMeshStandardMaterial?t:e).get(E.envMap||Y),B=W&&W.mapping===Hr?W.image.height:null,se=g[E.type];E.precision!==null&&(f=r.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));const ce=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,ve=ce!==void 0?ce.length:0;let Be=0;J.morphAttributes.position!==void 0&&(Be=1),J.morphAttributes.normal!==void 0&&(Be=2),J.morphAttributes.color!==void 0&&(Be=3);let Je,ee,le,xe;if(se){const ft=bn[se];Je=ft.vertexShader,ee=ft.fragmentShader}else Je=E.vertexShader,ee=E.fragmentShader,l.update(E),le=l.getVertexShaderID(E),xe=l.getFragmentShaderID(E);const he=i.getRenderTarget(),Le=i.state.buffers.depth.getReversed(),et=z.isInstancedMesh===!0,Ne=z.isBatchedMesh===!0,bt=!!E.map,gt=!!E.matcap,je=!!W,I=!!E.aoMap,$e=!!E.lightMap,Ie=!!E.bumpMap,Oe=!!E.normalMap,Pe=!!E.displacementMap,Qe=!!E.emissiveMap,Re=!!E.metalnessMap,w=!!E.roughnessMap,b=E.anisotropy>0,O=E.clearcoat>0,te=E.dispersion>0,ne=E.iridescence>0,Q=E.sheen>0,fe=E.transmission>0,de=b&&!!E.anisotropyMap,pe=O&&!!E.clearcoatMap,tt=O&&!!E.clearcoatNormalMap,ae=O&&!!E.clearcoatRoughnessMap,ye=ne&&!!E.iridescenceMap,He=ne&&!!E.iridescenceThicknessMap,ze=Q&&!!E.sheenColorMap,we=Q&&!!E.sheenRoughnessMap,it=!!E.specularMap,Ke=!!E.specularColorMap,_t=!!E.specularIntensityMap,D=fe&&!!E.transmissionMap,me=fe&&!!E.thicknessMap,Z=!!E.gradientMap,ie=!!E.alphaMap,be=E.alphaTest>0,_e=!!E.alphaHash,qe=!!E.extensions;let Mt=Vn;E.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(Mt=i.toneMapping);const Ot={shaderID:se,shaderType:E.type,shaderName:E.name,vertexShader:Je,fragmentShader:ee,defines:E.defines,customVertexShaderID:le,customFragmentShaderID:xe,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:Ne,batchingColor:Ne&&z._colorsTexture!==null,instancing:et,instancingColor:et&&z.instanceColor!==null,instancingMorph:et&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:he===null?i.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:Ui,alphaToCoverage:!!E.alphaToCoverage,map:bt,matcap:gt,envMap:je,envMapMode:je&&W.mapping,envMapCubeUVHeight:B,aoMap:I,lightMap:$e,bumpMap:Ie,normalMap:Oe,displacementMap:d&&Pe,emissiveMap:Qe,normalMapObjectSpace:Oe&&E.normalMapType===mh,normalMapTangentSpace:Oe&&E.normalMapType===ph,metalnessMap:Re,roughnessMap:w,anisotropy:b,anisotropyMap:de,clearcoat:O,clearcoatMap:pe,clearcoatNormalMap:tt,clearcoatRoughnessMap:ae,dispersion:te,iridescence:ne,iridescenceMap:ye,iridescenceThicknessMap:He,sheen:Q,sheenColorMap:ze,sheenRoughnessMap:we,specularMap:it,specularColorMap:Ke,specularIntensityMap:_t,transmission:fe,transmissionMap:D,thicknessMap:me,gradientMap:Z,opaque:E.transparent===!1&&E.blending===Ai&&E.alphaToCoverage===!1,alphaMap:ie,alphaTest:be,alphaHash:_e,combine:E.combine,mapUv:bt&&_(E.map.channel),aoMapUv:I&&_(E.aoMap.channel),lightMapUv:$e&&_(E.lightMap.channel),bumpMapUv:Ie&&_(E.bumpMap.channel),normalMapUv:Oe&&_(E.normalMap.channel),displacementMapUv:Pe&&_(E.displacementMap.channel),emissiveMapUv:Qe&&_(E.emissiveMap.channel),metalnessMapUv:Re&&_(E.metalnessMap.channel),roughnessMapUv:w&&_(E.roughnessMap.channel),anisotropyMapUv:de&&_(E.anisotropyMap.channel),clearcoatMapUv:pe&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:tt&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ae&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:He&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:ze&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:we&&_(E.sheenRoughnessMap.channel),specularMapUv:it&&_(E.specularMap.channel),specularColorMapUv:Ke&&_(E.specularColorMap.channel),specularIntensityMapUv:_t&&_(E.specularIntensityMap.channel),transmissionMapUv:D&&_(E.transmissionMap.channel),thicknessMapUv:me&&_(E.thicknessMap.channel),alphaMapUv:ie&&_(E.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(Oe||b),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!J.attributes.uv&&(bt||ie),fog:!!K,useFog:E.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Le,skinning:z.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:ve,morphTextureStride:Be,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Mt,decodeVideoTexture:bt&&E.map.isVideoTexture===!0&&st.getTransfer(E.map.colorSpace)===pt,decodeVideoTextureEmissive:Qe&&E.emissiveMap.isVideoTexture===!0&&st.getTransfer(E.emissiveMap.colorSpace)===pt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Kt,flipSided:E.side===Gt,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:qe&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&E.extensions.multiDraw===!0||Ne)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Ot.vertexUv1s=c.has(1),Ot.vertexUv2s=c.has(2),Ot.vertexUv3s=c.has(3),c.clear(),Ot}function p(E){const M=[];if(E.shaderID?M.push(E.shaderID):(M.push(E.customVertexShaderID),M.push(E.customFragmentShaderID)),E.defines!==void 0)for(const L in E.defines)M.push(L),M.push(E.defines[L]);return E.isRawShaderMaterial===!1&&(S(M,E),x(M,E),M.push(i.outputColorSpace)),M.push(E.customProgramCacheKey),M.join()}function S(E,M){E.push(M.precision),E.push(M.outputColorSpace),E.push(M.envMapMode),E.push(M.envMapCubeUVHeight),E.push(M.mapUv),E.push(M.alphaMapUv),E.push(M.lightMapUv),E.push(M.aoMapUv),E.push(M.bumpMapUv),E.push(M.normalMapUv),E.push(M.displacementMapUv),E.push(M.emissiveMapUv),E.push(M.metalnessMapUv),E.push(M.roughnessMapUv),E.push(M.anisotropyMapUv),E.push(M.clearcoatMapUv),E.push(M.clearcoatNormalMapUv),E.push(M.clearcoatRoughnessMapUv),E.push(M.iridescenceMapUv),E.push(M.iridescenceThicknessMapUv),E.push(M.sheenColorMapUv),E.push(M.sheenRoughnessMapUv),E.push(M.specularMapUv),E.push(M.specularColorMapUv),E.push(M.specularIntensityMapUv),E.push(M.transmissionMapUv),E.push(M.thicknessMapUv),E.push(M.combine),E.push(M.fogExp2),E.push(M.sizeAttenuation),E.push(M.morphTargetsCount),E.push(M.morphAttributeCount),E.push(M.numDirLights),E.push(M.numPointLights),E.push(M.numSpotLights),E.push(M.numSpotLightMaps),E.push(M.numHemiLights),E.push(M.numRectAreaLights),E.push(M.numDirLightShadows),E.push(M.numPointLightShadows),E.push(M.numSpotLightShadows),E.push(M.numSpotLightShadowsWithMaps),E.push(M.numLightProbes),E.push(M.shadowMapType),E.push(M.toneMapping),E.push(M.numClippingPlanes),E.push(M.numClipIntersection),E.push(M.depthPacking)}function x(E,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),E.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),E.push(o.mask)}function v(E){const M=g[E.type];let L;if(M){const k=bn[M];L=qh.clone(k.uniforms)}else L=E.uniforms;return L}function T(E,M){let L;for(let k=0,z=h.length;k<z;k++){const K=h[k];if(K.cacheKey===M){L=K,++L.usedTimes;break}}return L===void 0&&(L=new Gm(i,M,E,s),h.push(L)),L}function A(E){if(--E.usedTimes===0){const M=h.indexOf(E);h[M]=h[h.length-1],h.pop(),E.destroy()}}function R(E){l.remove(E)}function U(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:T,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:U}}function qm(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Ym(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Pc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Lc(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(u,d,f,g,_,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),e++,p}function o(u,d,f,g,_,m){const p=a(u,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?r.push(p):t.push(p)}function l(u,d,f,g,_,m){const p=a(u,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?r.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||Ym),n.length>1&&n.sort(d||Pc),r.length>1&&r.sort(d||Pc)}function h(){for(let u=e,d=i.length;u<d;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:l,finish:h,sort:c}}function jm(){let i=new WeakMap;function e(n,r){const s=i.get(n);let a;return s===void 0?(a=new Lc,i.set(n,[a])):r>=s.length?(a=new Lc,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Km(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new q,color:new Ze};break;case"SpotLight":t={position:new q,direction:new q,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new q,halfWidth:new q,halfHeight:new q};break}return i[e.id]=t,t}}}function Zm(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Jm=0;function Qm(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function eg(i){const e=new Km,t=Zm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new q);const r=new q,s=new yt,a=new yt;function o(c){let h=0,u=0,d=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,S=0,x=0,v=0,T=0,A=0,R=0;c.sort(Qm);for(let E=0,M=c.length;E<M;E++){const L=c[E],k=L.color,z=L.intensity,K=L.distance,J=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=k.r*z,u+=k.g*z,d+=k.b*z;else if(L.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(L.sh.coefficients[Y],z);R++}else if(L.isDirectionalLight){const Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const W=L.shadow,B=t.get(L);B.shadowIntensity=W.intensity,B.shadowBias=W.bias,B.shadowNormalBias=W.normalBias,B.shadowRadius=W.radius,B.shadowMapSize=W.mapSize,n.directionalShadow[f]=B,n.directionalShadowMap[f]=J,n.directionalShadowMatrix[f]=L.shadow.matrix,S++}n.directional[f]=Y,f++}else if(L.isSpotLight){const Y=e.get(L);Y.position.setFromMatrixPosition(L.matrixWorld),Y.color.copy(k).multiplyScalar(z),Y.distance=K,Y.coneCos=Math.cos(L.angle),Y.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Y.decay=L.decay,n.spot[_]=Y;const W=L.shadow;if(L.map&&(n.spotLightMap[T]=L.map,T++,W.updateMatrices(L),L.castShadow&&A++),n.spotLightMatrix[_]=W.matrix,L.castShadow){const B=t.get(L);B.shadowIntensity=W.intensity,B.shadowBias=W.bias,B.shadowNormalBias=W.normalBias,B.shadowRadius=W.radius,B.shadowMapSize=W.mapSize,n.spotShadow[_]=B,n.spotShadowMap[_]=J,v++}_++}else if(L.isRectAreaLight){const Y=e.get(L);Y.color.copy(k).multiplyScalar(z),Y.halfWidth.set(L.width*.5,0,0),Y.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=Y,m++}else if(L.isPointLight){const Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),Y.distance=L.distance,Y.decay=L.decay,L.castShadow){const W=L.shadow,B=t.get(L);B.shadowIntensity=W.intensity,B.shadowBias=W.bias,B.shadowNormalBias=W.normalBias,B.shadowRadius=W.radius,B.shadowMapSize=W.mapSize,B.shadowCameraNear=W.camera.near,B.shadowCameraFar=W.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=J,n.pointShadowMatrix[g]=L.shadow.matrix,x++}n.point[g]=Y,g++}else if(L.isHemisphereLight){const Y=e.get(L);Y.skyColor.copy(L.color).multiplyScalar(z),Y.groundColor.copy(L.groundColor).multiplyScalar(z),n.hemi[p]=Y,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ue.LTC_FLOAT_1,n.rectAreaLTC2=ue.LTC_FLOAT_2):(n.rectAreaLTC1=ue.LTC_HALF_1,n.rectAreaLTC2=ue.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const U=n.hash;(U.directionalLength!==f||U.pointLength!==g||U.spotLength!==_||U.rectAreaLength!==m||U.hemiLength!==p||U.numDirectionalShadows!==S||U.numPointShadows!==x||U.numSpotShadows!==v||U.numSpotMaps!==T||U.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=v+T-A,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,U.directionalLength=f,U.pointLength=g,U.spotLength=_,U.rectAreaLength=m,U.hemiLength=p,U.numDirectionalShadows=S,U.numPointShadows=x,U.numSpotShadows=v,U.numSpotMaps=T,U.numLightProbes=R,n.version=Jm++)}function l(c,h){let u=0,d=0,f=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){const x=c[p];if(x.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),u++}else if(x.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),f++}else if(x.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),a.identity(),s.copy(x.matrixWorld),s.premultiply(m),a.extractRotation(s),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(x.isPointLight){const v=n.point[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function Dc(i){const e=new eg(i),t=[],n=[];function r(h){c.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function tg(i){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new Dc(i),e.set(r,[o])):s>=a.length?(o=new Dc(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const ng=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ig=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function rg(i,e,t){let n=new so;const r=new ut,s=new ut,a=new xt,o=new rf({depthPacking:fh}),l=new sf,c={},h=t.maxTextureSize,u={[zn]:Gt,[Gt]:zn,[Kt]:Kt},d=new Qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:ng,fragmentShader:ig}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Jn;g.setAttribute("position",new gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Dt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rl;let p=this.type;this.render=function(A,R,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const E=i.getRenderTarget(),M=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Gn),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const z=p!==Mn&&this.type===Mn,K=p===Mn&&this.type!==Mn;for(let J=0,Y=A.length;J<Y;J++){const W=A[J],B=W.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);const se=B.getFrameExtents();if(r.multiply(se),s.copy(B.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/se.x),r.x=s.x*se.x,B.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/se.y),r.y=s.y*se.y,B.mapSize.y=s.y)),B.map===null||z===!0||K===!0){const ve=this.type!==Mn?{minFilter:sn,magFilter:sn}:{};B.map!==null&&B.map.dispose(),B.map=new di(r.x,r.y,ve),B.map.texture.name=W.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();const ce=B.getViewportCount();for(let ve=0;ve<ce;ve++){const Be=B.getViewport(ve);a.set(s.x*Be.x,s.y*Be.y,s.x*Be.z,s.y*Be.w),k.viewport(a),B.updateMatrices(W,ve),n=B.getFrustum(),v(R,U,B.camera,W,this.type)}B.isPointLightShadow!==!0&&this.type===Mn&&S(B,U),B.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(E,M,L)};function S(A,R){const U=e.update(_);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new di(r.x,r.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(R,null,U,d,_,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(R,null,U,f,_,null)}function x(A,R,U,E){let M=null;const L=U.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)M=L;else if(M=U.isPointLight===!0?l:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const k=M.uuid,z=R.uuid;let K=c[k];K===void 0&&(K={},c[k]=K);let J=K[z];J===void 0&&(J=M.clone(),K[z]=J,R.addEventListener("dispose",T)),M=J}if(M.visible=R.visible,M.wireframe=R.wireframe,E===Mn?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:u[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,U.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const k=i.properties.get(M);k.light=U}return M}function v(A,R,U,E,M){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===Mn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,A.matrixWorld);const z=e.update(A),K=A.material;if(Array.isArray(K)){const J=z.groups;for(let Y=0,W=J.length;Y<W;Y++){const B=J[Y],se=K[B.materialIndex];if(se&&se.visible){const ce=x(A,se,E,M);A.onBeforeShadow(i,A,R,U,z,ce,B),i.renderBufferDirect(U,null,z,ce,A,B),A.onAfterShadow(i,A,R,U,z,ce,B)}}}else if(K.visible){const J=x(A,K,E,M);A.onBeforeShadow(i,A,R,U,z,J,null),i.renderBufferDirect(U,null,z,J,A,null),A.onAfterShadow(i,A,R,U,z,J,null)}}const k=A.children;for(let z=0,K=k.length;z<K;z++)v(k[z],R,U,E,M)}function T(A){A.target.removeEventListener("dispose",T);for(const U in c){const E=c[U],M=A.target.uuid;M in E&&(E[M].dispose(),delete E[M])}}}const sg={[Gs]:Vs,[Ws]:qs,[$s]:Ys,[Ri]:Xs,[Vs]:Gs,[qs]:Ws,[Ys]:$s,[Xs]:Ri};function ag(i,e){function t(){let D=!1;const me=new xt;let Z=null;const ie=new xt(0,0,0,0);return{setMask:function(be){Z!==be&&!D&&(i.colorMask(be,be,be,be),Z=be)},setLocked:function(be){D=be},setClear:function(be,_e,qe,Mt,Ot){Ot===!0&&(be*=Mt,_e*=Mt,qe*=Mt),me.set(be,_e,qe,Mt),ie.equals(me)===!1&&(i.clearColor(be,_e,qe,Mt),ie.copy(me))},reset:function(){D=!1,Z=null,ie.set(-1,0,0,0)}}}function n(){let D=!1,me=!1,Z=null,ie=null,be=null;return{setReversed:function(_e){if(me!==_e){const qe=e.get("EXT_clip_control");me?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT);const Mt=be;be=null,this.setClear(Mt)}me=_e},getReversed:function(){return me},setTest:function(_e){_e?he(i.DEPTH_TEST):Le(i.DEPTH_TEST)},setMask:function(_e){Z!==_e&&!D&&(i.depthMask(_e),Z=_e)},setFunc:function(_e){if(me&&(_e=sg[_e]),ie!==_e){switch(_e){case Gs:i.depthFunc(i.NEVER);break;case Vs:i.depthFunc(i.ALWAYS);break;case Ws:i.depthFunc(i.LESS);break;case Ri:i.depthFunc(i.LEQUAL);break;case $s:i.depthFunc(i.EQUAL);break;case Xs:i.depthFunc(i.GEQUAL);break;case qs:i.depthFunc(i.GREATER);break;case Ys:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ie=_e}},setLocked:function(_e){D=_e},setClear:function(_e){be!==_e&&(me&&(_e=1-_e),i.clearDepth(_e),be=_e)},reset:function(){D=!1,Z=null,ie=null,be=null,me=!1}}}function r(){let D=!1,me=null,Z=null,ie=null,be=null,_e=null,qe=null,Mt=null,Ot=null;return{setTest:function(ft){D||(ft?he(i.STENCIL_TEST):Le(i.STENCIL_TEST))},setMask:function(ft){me!==ft&&!D&&(i.stencilMask(ft),me=ft)},setFunc:function(ft,pn,Hn){(Z!==ft||ie!==pn||be!==Hn)&&(i.stencilFunc(ft,pn,Hn),Z=ft,ie=pn,be=Hn)},setOp:function(ft,pn,Hn){(_e!==ft||qe!==pn||Mt!==Hn)&&(i.stencilOp(ft,pn,Hn),_e=ft,qe=pn,Mt=Hn)},setLocked:function(ft){D=ft},setClear:function(ft){Ot!==ft&&(i.clearStencil(ft),Ot=ft)},reset:function(){D=!1,me=null,Z=null,ie=null,be=null,_e=null,qe=null,Mt=null,Ot=null}}}const s=new t,a=new n,o=new r,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,S=null,x=null,v=null,T=null,A=null,R=new Ze(0,0,0),U=0,E=!1,M=null,L=null,k=null,z=null,K=null;const J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,W=0;const B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(B)[1]),Y=W>=1):B.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),Y=W>=2);let se=null,ce={};const ve=i.getParameter(i.SCISSOR_BOX),Be=i.getParameter(i.VIEWPORT),Je=new xt().fromArray(ve),ee=new xt().fromArray(Be);function le(D,me,Z,ie){const be=new Uint8Array(4),_e=i.createTexture();i.bindTexture(D,_e),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qe=0;qe<Z;qe++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(me,0,i.RGBA,1,1,ie,0,i.RGBA,i.UNSIGNED_BYTE,be):i.texImage2D(me+qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,be);return _e}const xe={};xe[i.TEXTURE_2D]=le(i.TEXTURE_2D,i.TEXTURE_2D,1),xe[i.TEXTURE_CUBE_MAP]=le(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[i.TEXTURE_2D_ARRAY]=le(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),xe[i.TEXTURE_3D]=le(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),he(i.DEPTH_TEST),a.setFunc(Ri),Ie(!1),Oe(il),he(i.CULL_FACE),I(Gn);function he(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function Le(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function et(D,me){return u[D]!==me?(i.bindFramebuffer(D,me),u[D]=me,D===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=me),D===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=me),!0):!1}function Ne(D,me){let Z=f,ie=!1;if(D){Z=d.get(me),Z===void 0&&(Z=[],d.set(me,Z));const be=D.textures;if(Z.length!==be.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let _e=0,qe=be.length;_e<qe;_e++)Z[_e]=i.COLOR_ATTACHMENT0+_e;Z.length=be.length,ie=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,ie=!0);ie&&i.drawBuffers(Z)}function bt(D){return g!==D?(i.useProgram(D),g=D,!0):!1}const gt={[oi]:i.FUNC_ADD,[Hu]:i.FUNC_SUBTRACT,[zu]:i.FUNC_REVERSE_SUBTRACT};gt[Gu]=i.MIN,gt[Vu]=i.MAX;const je={[Wu]:i.ZERO,[$u]:i.ONE,[Xu]:i.SRC_COLOR,[Hs]:i.SRC_ALPHA,[Ju]:i.SRC_ALPHA_SATURATE,[Ku]:i.DST_COLOR,[Yu]:i.DST_ALPHA,[qu]:i.ONE_MINUS_SRC_COLOR,[zs]:i.ONE_MINUS_SRC_ALPHA,[Zu]:i.ONE_MINUS_DST_COLOR,[ju]:i.ONE_MINUS_DST_ALPHA,[Qu]:i.CONSTANT_COLOR,[eh]:i.ONE_MINUS_CONSTANT_COLOR,[th]:i.CONSTANT_ALPHA,[nh]:i.ONE_MINUS_CONSTANT_ALPHA};function I(D,me,Z,ie,be,_e,qe,Mt,Ot,ft){if(D===Gn){_===!0&&(Le(i.BLEND),_=!1);return}if(_===!1&&(he(i.BLEND),_=!0),D!==Ou){if(D!==m||ft!==E){if((p!==oi||v!==oi)&&(i.blendEquation(i.FUNC_ADD),p=oi,v=oi),ft)switch(D){case Ai:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Or:i.blendFunc(i.ONE,i.ONE);break;case al:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ol:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Ai:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Or:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case al:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ol:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}S=null,x=null,T=null,A=null,R.set(0,0,0),U=0,m=D,E=ft}return}be=be||me,_e=_e||Z,qe=qe||ie,(me!==p||be!==v)&&(i.blendEquationSeparate(gt[me],gt[be]),p=me,v=be),(Z!==S||ie!==x||_e!==T||qe!==A)&&(i.blendFuncSeparate(je[Z],je[ie],je[_e],je[qe]),S=Z,x=ie,T=_e,A=qe),(Mt.equals(R)===!1||Ot!==U)&&(i.blendColor(Mt.r,Mt.g,Mt.b,Ot),R.copy(Mt),U=Ot),m=D,E=!1}function $e(D,me){D.side===Kt?Le(i.CULL_FACE):he(i.CULL_FACE);let Z=D.side===Gt;me&&(Z=!Z),Ie(Z),D.blending===Ai&&D.transparent===!1?I(Gn):I(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),s.setMask(D.colorWrite);const ie=D.stencilWrite;o.setTest(ie),ie&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Qe(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?he(i.SAMPLE_ALPHA_TO_COVERAGE):Le(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ie(D){M!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),M=D)}function Oe(D){D!==Fu?(he(i.CULL_FACE),D!==L&&(D===il?i.cullFace(i.BACK):D===Bu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Le(i.CULL_FACE),L=D}function Pe(D){D!==k&&(Y&&i.lineWidth(D),k=D)}function Qe(D,me,Z){D?(he(i.POLYGON_OFFSET_FILL),(z!==me||K!==Z)&&(i.polygonOffset(me,Z),z=me,K=Z)):Le(i.POLYGON_OFFSET_FILL)}function Re(D){D?he(i.SCISSOR_TEST):Le(i.SCISSOR_TEST)}function w(D){D===void 0&&(D=i.TEXTURE0+J-1),se!==D&&(i.activeTexture(D),se=D)}function b(D,me,Z){Z===void 0&&(se===null?Z=i.TEXTURE0+J-1:Z=se);let ie=ce[Z];ie===void 0&&(ie={type:void 0,texture:void 0},ce[Z]=ie),(ie.type!==D||ie.texture!==me)&&(se!==Z&&(i.activeTexture(Z),se=Z),i.bindTexture(D,me||xe[D]),ie.type=D,ie.texture=me)}function O(){const D=ce[se];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function te(){try{i.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ne(){try{i.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Q(){try{i.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function fe(){try{i.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function de(){try{i.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function pe(){try{i.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function tt(){try{i.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ae(){try{i.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ye(){try{i.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function He(){try{i.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ze(D){Je.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),Je.copy(D))}function we(D){ee.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),ee.copy(D))}function it(D,me){let Z=c.get(me);Z===void 0&&(Z=new WeakMap,c.set(me,Z));let ie=Z.get(D);ie===void 0&&(ie=i.getUniformBlockIndex(me,D.name),Z.set(D,ie))}function Ke(D,me){const ie=c.get(me).get(D);l.get(me)!==ie&&(i.uniformBlockBinding(me,ie,D.__bindingPointIndex),l.set(me,ie))}function _t(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},se=null,ce={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,S=null,x=null,v=null,T=null,A=null,R=new Ze(0,0,0),U=0,E=!1,M=null,L=null,k=null,z=null,K=null,Je.set(0,0,i.canvas.width,i.canvas.height),ee.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:he,disable:Le,bindFramebuffer:et,drawBuffers:Ne,useProgram:bt,setBlending:I,setMaterial:$e,setFlipSided:Ie,setCullFace:Oe,setLineWidth:Pe,setPolygonOffset:Qe,setScissorTest:Re,activeTexture:w,bindTexture:b,unbindTexture:O,compressedTexImage2D:te,compressedTexImage3D:ne,texImage2D:ye,texImage3D:He,updateUBOMapping:it,uniformBlockBinding:Ke,texStorage2D:tt,texStorage3D:ae,texSubImage2D:Q,texSubImage3D:fe,compressedTexSubImage2D:de,compressedTexSubImage3D:pe,scissor:ze,viewport:we,reset:_t}}function og(i,e,t,n,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ut,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,b){return f?new OffscreenCanvas(w,b):pr("canvas")}function _(w,b,O){let te=1;const ne=Re(w);if((ne.width>O||ne.height>O)&&(te=O/Math.max(ne.width,ne.height)),te<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const Q=Math.floor(te*ne.width),fe=Math.floor(te*ne.height);u===void 0&&(u=g(Q,fe));const de=b?g(Q,fe):u;return de.width=Q,de.height=fe,de.getContext("2d").drawImage(w,0,0,Q,fe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+Q+"x"+fe+")."),de}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),w;return w}function m(w){return w.generateMipmaps}function p(w){i.generateMipmap(w)}function S(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(w,b,O,te,ne=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Q=b;if(b===i.RED&&(O===i.FLOAT&&(Q=i.R32F),O===i.HALF_FLOAT&&(Q=i.R16F),O===i.UNSIGNED_BYTE&&(Q=i.R8)),b===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(Q=i.R8UI),O===i.UNSIGNED_SHORT&&(Q=i.R16UI),O===i.UNSIGNED_INT&&(Q=i.R32UI),O===i.BYTE&&(Q=i.R8I),O===i.SHORT&&(Q=i.R16I),O===i.INT&&(Q=i.R32I)),b===i.RG&&(O===i.FLOAT&&(Q=i.RG32F),O===i.HALF_FLOAT&&(Q=i.RG16F),O===i.UNSIGNED_BYTE&&(Q=i.RG8)),b===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(Q=i.RG8UI),O===i.UNSIGNED_SHORT&&(Q=i.RG16UI),O===i.UNSIGNED_INT&&(Q=i.RG32UI),O===i.BYTE&&(Q=i.RG8I),O===i.SHORT&&(Q=i.RG16I),O===i.INT&&(Q=i.RG32I)),b===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),O===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),O===i.UNSIGNED_INT&&(Q=i.RGB32UI),O===i.BYTE&&(Q=i.RGB8I),O===i.SHORT&&(Q=i.RGB16I),O===i.INT&&(Q=i.RGB32I)),b===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),O===i.UNSIGNED_INT&&(Q=i.RGBA32UI),O===i.BYTE&&(Q=i.RGBA8I),O===i.SHORT&&(Q=i.RGBA16I),O===i.INT&&(Q=i.RGBA32I)),b===i.RGB&&O===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),b===i.RGBA){const fe=ne?qr:st.getTransfer(te);O===i.FLOAT&&(Q=i.RGBA32F),O===i.HALF_FLOAT&&(Q=i.RGBA16F),O===i.UNSIGNED_BYTE&&(Q=fe===pt?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function v(w,b){let O;return w?b===null||b===li||b===Pi?O=i.DEPTH24_STENCIL8:b===Tn?O=i.DEPTH32F_STENCIL8:b===dr&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===li||b===Pi?O=i.DEPTH_COMPONENT24:b===Tn?O=i.DEPTH_COMPONENT32F:b===dr&&(O=i.DEPTH_COMPONENT16),O}function T(w,b){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==sn&&w.minFilter!==an?Math.log2(Math.max(b.width,b.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?b.mipmaps.length:1}function A(w){const b=w.target;b.removeEventListener("dispose",A),U(b),b.isVideoTexture&&h.delete(b)}function R(w){const b=w.target;b.removeEventListener("dispose",R),M(b)}function U(w){const b=n.get(w);if(b.__webglInit===void 0)return;const O=w.source,te=d.get(O);if(te){const ne=te[b.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&E(w),Object.keys(te).length===0&&d.delete(O)}n.remove(w)}function E(w){const b=n.get(w);i.deleteTexture(b.__webglTexture);const O=w.source,te=d.get(O);delete te[b.__cacheKey],a.memory.textures--}function M(w){const b=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(b.__webglFramebuffer[te]))for(let ne=0;ne<b.__webglFramebuffer[te].length;ne++)i.deleteFramebuffer(b.__webglFramebuffer[te][ne]);else i.deleteFramebuffer(b.__webglFramebuffer[te]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[te])}else{if(Array.isArray(b.__webglFramebuffer))for(let te=0;te<b.__webglFramebuffer.length;te++)i.deleteFramebuffer(b.__webglFramebuffer[te]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let te=0;te<b.__webglColorRenderbuffer.length;te++)b.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[te]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const O=w.textures;for(let te=0,ne=O.length;te<ne;te++){const Q=n.get(O[te]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),a.memory.textures--),n.remove(O[te])}n.remove(w)}let L=0;function k(){L=0}function z(){const w=L;return w>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+r.maxTextures),L+=1,w}function K(w){const b=[];return b.push(w.wrapS),b.push(w.wrapT),b.push(w.wrapR||0),b.push(w.magFilter),b.push(w.minFilter),b.push(w.anisotropy),b.push(w.internalFormat),b.push(w.format),b.push(w.type),b.push(w.generateMipmaps),b.push(w.premultiplyAlpha),b.push(w.flipY),b.push(w.unpackAlignment),b.push(w.colorSpace),b.join()}function J(w,b){const O=n.get(w);if(w.isVideoTexture&&Pe(w),w.isRenderTargetTexture===!1&&w.version>0&&O.__version!==w.version){const te=w.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ee(O,w,b);return}}t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+b)}function Y(w,b){const O=n.get(w);if(w.version>0&&O.__version!==w.version){ee(O,w,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+b)}function W(w,b){const O=n.get(w);if(w.version>0&&O.__version!==w.version){ee(O,w,b);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+b)}function B(w,b){const O=n.get(w);if(w.version>0&&O.__version!==w.version){le(O,w,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+b)}const se={[Zs]:i.REPEAT,[En]:i.CLAMP_TO_EDGE,[Js]:i.MIRRORED_REPEAT},ce={[sn]:i.NEAREST,[uh]:i.NEAREST_MIPMAP_NEAREST,[zr]:i.NEAREST_MIPMAP_LINEAR,[an]:i.LINEAR,[Qs]:i.LINEAR_MIPMAP_NEAREST,[Wn]:i.LINEAR_MIPMAP_LINEAR},ve={[gh]:i.NEVER,[Sh]:i.ALWAYS,[_h]:i.LESS,[Sl]:i.LEQUAL,[bh]:i.EQUAL,[yh]:i.GEQUAL,[vh]:i.GREATER,[xh]:i.NOTEQUAL};function Be(w,b){if(b.type===Tn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===an||b.magFilter===Qs||b.magFilter===zr||b.magFilter===Wn||b.minFilter===an||b.minFilter===Qs||b.minFilter===zr||b.minFilter===Wn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,se[b.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,se[b.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,se[b.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,ce[b.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,ce[b.minFilter]),b.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,ve[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===sn||b.minFilter!==zr&&b.minFilter!==Wn||b.type===Tn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Je(w,b){let O=!1;w.__webglInit===void 0&&(w.__webglInit=!0,b.addEventListener("dispose",A));const te=b.source;let ne=d.get(te);ne===void 0&&(ne={},d.set(te,ne));const Q=K(b);if(Q!==w.__cacheKey){ne[Q]===void 0&&(ne[Q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),ne[Q].usedTimes++;const fe=ne[w.__cacheKey];fe!==void 0&&(ne[w.__cacheKey].usedTimes--,fe.usedTimes===0&&E(b)),w.__cacheKey=Q,w.__webglTexture=ne[Q].texture}return O}function ee(w,b,O){let te=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(te=i.TEXTURE_3D);const ne=Je(w,b),Q=b.source;t.bindTexture(te,w.__webglTexture,i.TEXTURE0+O);const fe=n.get(Q);if(Q.version!==fe.__version||ne===!0){t.activeTexture(i.TEXTURE0+O);const de=st.getPrimaries(st.workingColorSpace),pe=b.colorSpace===$n?null:st.getPrimaries(b.colorSpace),tt=b.colorSpace===$n||de===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let ae=_(b.image,!1,r.maxTextureSize);ae=Qe(b,ae);const ye=s.convert(b.format,b.colorSpace),He=s.convert(b.type);let ze=x(b.internalFormat,ye,He,b.colorSpace,b.isVideoTexture);Be(te,b);let we;const it=b.mipmaps,Ke=b.isVideoTexture!==!0,_t=fe.__version===void 0||ne===!0,D=Q.dataReady,me=T(b,ae);if(b.isDepthTexture)ze=v(b.format===Di,b.type),_t&&(Ke?t.texStorage2D(i.TEXTURE_2D,1,ze,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,ze,ae.width,ae.height,0,ye,He,null));else if(b.isDataTexture)if(it.length>0){Ke&&_t&&t.texStorage2D(i.TEXTURE_2D,me,ze,it[0].width,it[0].height);for(let Z=0,ie=it.length;Z<ie;Z++)we=it[Z],Ke?D&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,we.width,we.height,ye,He,we.data):t.texImage2D(i.TEXTURE_2D,Z,ze,we.width,we.height,0,ye,He,we.data);b.generateMipmaps=!1}else Ke?(_t&&t.texStorage2D(i.TEXTURE_2D,me,ze,ae.width,ae.height),D&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ae.width,ae.height,ye,He,ae.data)):t.texImage2D(i.TEXTURE_2D,0,ze,ae.width,ae.height,0,ye,He,ae.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ke&&_t&&t.texStorage3D(i.TEXTURE_2D_ARRAY,me,ze,it[0].width,it[0].height,ae.depth);for(let Z=0,ie=it.length;Z<ie;Z++)if(we=it[Z],b.format!==on)if(ye!==null)if(Ke){if(D)if(b.layerUpdates.size>0){const be=rc(we.width,we.height,b.format,b.type);for(const _e of b.layerUpdates){const qe=we.data.subarray(_e*be/we.data.BYTES_PER_ELEMENT,(_e+1)*be/we.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,_e,we.width,we.height,1,ye,qe)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,we.width,we.height,ae.depth,ye,we.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Z,ze,we.width,we.height,ae.depth,0,we.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ke?D&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,we.width,we.height,ae.depth,ye,He,we.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Z,ze,we.width,we.height,ae.depth,0,ye,He,we.data)}else{Ke&&_t&&t.texStorage2D(i.TEXTURE_2D,me,ze,it[0].width,it[0].height);for(let Z=0,ie=it.length;Z<ie;Z++)we=it[Z],b.format!==on?ye!==null?Ke?D&&t.compressedTexSubImage2D(i.TEXTURE_2D,Z,0,0,we.width,we.height,ye,we.data):t.compressedTexImage2D(i.TEXTURE_2D,Z,ze,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ke?D&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,we.width,we.height,ye,He,we.data):t.texImage2D(i.TEXTURE_2D,Z,ze,we.width,we.height,0,ye,He,we.data)}else if(b.isDataArrayTexture)if(Ke){if(_t&&t.texStorage3D(i.TEXTURE_2D_ARRAY,me,ze,ae.width,ae.height,ae.depth),D)if(b.layerUpdates.size>0){const Z=rc(ae.width,ae.height,b.format,b.type);for(const ie of b.layerUpdates){const be=ae.data.subarray(ie*Z/ae.data.BYTES_PER_ELEMENT,(ie+1)*Z/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ie,ae.width,ae.height,1,ye,He,be)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,ye,He,ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ze,ae.width,ae.height,ae.depth,0,ye,He,ae.data);else if(b.isData3DTexture)Ke?(_t&&t.texStorage3D(i.TEXTURE_3D,me,ze,ae.width,ae.height,ae.depth),D&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,ye,He,ae.data)):t.texImage3D(i.TEXTURE_3D,0,ze,ae.width,ae.height,ae.depth,0,ye,He,ae.data);else if(b.isFramebufferTexture){if(_t)if(Ke)t.texStorage2D(i.TEXTURE_2D,me,ze,ae.width,ae.height);else{let Z=ae.width,ie=ae.height;for(let be=0;be<me;be++)t.texImage2D(i.TEXTURE_2D,be,ze,Z,ie,0,ye,He,null),Z>>=1,ie>>=1}}else if(it.length>0){if(Ke&&_t){const Z=Re(it[0]);t.texStorage2D(i.TEXTURE_2D,me,ze,Z.width,Z.height)}for(let Z=0,ie=it.length;Z<ie;Z++)we=it[Z],Ke?D&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,ye,He,we):t.texImage2D(i.TEXTURE_2D,Z,ze,ye,He,we);b.generateMipmaps=!1}else if(Ke){if(_t){const Z=Re(ae);t.texStorage2D(i.TEXTURE_2D,me,ze,Z.width,Z.height)}D&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,He,ae)}else t.texImage2D(i.TEXTURE_2D,0,ze,ye,He,ae);m(b)&&p(te),fe.__version=Q.version,b.onUpdate&&b.onUpdate(b)}w.__version=b.version}function le(w,b,O){if(b.image.length!==6)return;const te=Je(w,b),ne=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+O);const Q=n.get(ne);if(ne.version!==Q.__version||te===!0){t.activeTexture(i.TEXTURE0+O);const fe=st.getPrimaries(st.workingColorSpace),de=b.colorSpace===$n?null:st.getPrimaries(b.colorSpace),pe=b.colorSpace===$n||fe===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);const tt=b.isCompressedTexture||b.image[0].isCompressedTexture,ae=b.image[0]&&b.image[0].isDataTexture,ye=[];for(let ie=0;ie<6;ie++)!tt&&!ae?ye[ie]=_(b.image[ie],!0,r.maxCubemapSize):ye[ie]=ae?b.image[ie].image:b.image[ie],ye[ie]=Qe(b,ye[ie]);const He=ye[0],ze=s.convert(b.format,b.colorSpace),we=s.convert(b.type),it=x(b.internalFormat,ze,we,b.colorSpace),Ke=b.isVideoTexture!==!0,_t=Q.__version===void 0||te===!0,D=ne.dataReady;let me=T(b,He);Be(i.TEXTURE_CUBE_MAP,b);let Z;if(tt){Ke&&_t&&t.texStorage2D(i.TEXTURE_CUBE_MAP,me,it,He.width,He.height);for(let ie=0;ie<6;ie++){Z=ye[ie].mipmaps;for(let be=0;be<Z.length;be++){const _e=Z[be];b.format!==on?ze!==null?Ke?D&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,be,0,0,_e.width,_e.height,ze,_e.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,be,it,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ke?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,be,0,0,_e.width,_e.height,ze,we,_e.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,be,it,_e.width,_e.height,0,ze,we,_e.data)}}}else{if(Z=b.mipmaps,Ke&&_t){Z.length>0&&me++;const ie=Re(ye[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,me,it,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(ae){Ke?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,ye[ie].width,ye[ie].height,ze,we,ye[ie].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,it,ye[ie].width,ye[ie].height,0,ze,we,ye[ie].data);for(let be=0;be<Z.length;be++){const qe=Z[be].image[ie].image;Ke?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,be+1,0,0,qe.width,qe.height,ze,we,qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,be+1,it,qe.width,qe.height,0,ze,we,qe.data)}}else{Ke?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,ze,we,ye[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,it,ze,we,ye[ie]);for(let be=0;be<Z.length;be++){const _e=Z[be];Ke?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,be+1,0,0,ze,we,_e.image[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,be+1,it,ze,we,_e.image[ie])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),Q.__version=ne.version,b.onUpdate&&b.onUpdate(b)}w.__version=b.version}function xe(w,b,O,te,ne,Q){const fe=s.convert(O.format,O.colorSpace),de=s.convert(O.type),pe=x(O.internalFormat,fe,de,O.colorSpace),tt=n.get(b),ae=n.get(O);if(ae.__renderTarget=b,!tt.__hasExternalTextures){const ye=Math.max(1,b.width>>Q),He=Math.max(1,b.height>>Q);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,Q,pe,ye,He,b.depth,0,fe,de,null):t.texImage2D(ne,Q,pe,ye,He,0,fe,de,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),Oe(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,ne,ae.__webglTexture,0,Ie(b)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,ne,ae.__webglTexture,Q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function he(w,b,O){if(i.bindRenderbuffer(i.RENDERBUFFER,w),b.depthBuffer){const te=b.depthTexture,ne=te&&te.isDepthTexture?te.type:null,Q=v(b.stencilBuffer,ne),fe=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=Ie(b);Oe(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de,Q,b.width,b.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,de,Q,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Q,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,w)}else{const te=b.textures;for(let ne=0;ne<te.length;ne++){const Q=te[ne],fe=s.convert(Q.format,Q.colorSpace),de=s.convert(Q.type),pe=x(Q.internalFormat,fe,de,Q.colorSpace),tt=Ie(b);O&&Oe(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,tt,pe,b.width,b.height):Oe(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,tt,pe,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,pe,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Le(w,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const te=n.get(b.depthTexture);te.__renderTarget=b,(!te.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),J(b.depthTexture,0);const ne=te.__webglTexture,Q=Ie(b);if(b.depthTexture.format===Li)Oe(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0);else if(b.depthTexture.format===Di)Oe(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function et(w){const b=n.get(w),O=w.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==w.depthTexture){const te=w.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),te){const ne=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,te.removeEventListener("dispose",ne)};te.addEventListener("dispose",ne),b.__depthDisposeCallback=ne}b.__boundDepthTexture=te}if(w.depthTexture&&!b.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Le(b.__webglFramebuffer,w)}else if(O){b.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[te]),b.__webglDepthbuffer[te]===void 0)b.__webglDepthbuffer[te]=i.createRenderbuffer(),he(b.__webglDepthbuffer[te],w,!1);else{const ne=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=b.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,Q)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),he(b.__webglDepthbuffer,w,!1);else{const te=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,ne)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ne(w,b,O){const te=n.get(w);b!==void 0&&xe(te.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&et(w)}function bt(w){const b=w.texture,O=n.get(w),te=n.get(b);w.addEventListener("dispose",R);const ne=w.textures,Q=w.isWebGLCubeRenderTarget===!0,fe=ne.length>1;if(fe||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=b.version,a.memory.textures++),Q){O.__webglFramebuffer=[];for(let de=0;de<6;de++)if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer[de]=[];for(let pe=0;pe<b.mipmaps.length;pe++)O.__webglFramebuffer[de][pe]=i.createFramebuffer()}else O.__webglFramebuffer[de]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer=[];for(let de=0;de<b.mipmaps.length;de++)O.__webglFramebuffer[de]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(fe)for(let de=0,pe=ne.length;de<pe;de++){const tt=n.get(ne[de]);tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&Oe(w)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let de=0;de<ne.length;de++){const pe=ne[de];O.__webglColorRenderbuffer[de]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[de]);const tt=s.convert(pe.format,pe.colorSpace),ae=s.convert(pe.type),ye=x(pe.internalFormat,tt,ae,pe.colorSpace,w.isXRRenderTarget===!0),He=Ie(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,He,ye,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,O.__webglColorRenderbuffer[de])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),he(O.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),Be(i.TEXTURE_CUBE_MAP,b);for(let de=0;de<6;de++)if(b.mipmaps&&b.mipmaps.length>0)for(let pe=0;pe<b.mipmaps.length;pe++)xe(O.__webglFramebuffer[de][pe],w,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,pe);else xe(O.__webglFramebuffer[de],w,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);m(b)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(fe){for(let de=0,pe=ne.length;de<pe;de++){const tt=ne[de],ae=n.get(tt);t.bindTexture(i.TEXTURE_2D,ae.__webglTexture),Be(i.TEXTURE_2D,tt),xe(O.__webglFramebuffer,w,tt,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,0),m(tt)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let de=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(de=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,te.__webglTexture),Be(de,b),b.mipmaps&&b.mipmaps.length>0)for(let pe=0;pe<b.mipmaps.length;pe++)xe(O.__webglFramebuffer[pe],w,b,i.COLOR_ATTACHMENT0,de,pe);else xe(O.__webglFramebuffer,w,b,i.COLOR_ATTACHMENT0,de,0);m(b)&&p(de),t.unbindTexture()}w.depthBuffer&&et(w)}function gt(w){const b=w.textures;for(let O=0,te=b.length;O<te;O++){const ne=b[O];if(m(ne)){const Q=S(w),fe=n.get(ne).__webglTexture;t.bindTexture(Q,fe),p(Q),t.unbindTexture()}}}const je=[],I=[];function $e(w){if(w.samples>0){if(Oe(w)===!1){const b=w.textures,O=w.width,te=w.height;let ne=i.COLOR_BUFFER_BIT;const Q=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=n.get(w),de=b.length>1;if(de)for(let pe=0;pe<b.length;pe++)t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let pe=0;pe<b.length;pe++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),de){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,fe.__webglColorRenderbuffer[pe]);const tt=n.get(b[pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,tt,0)}i.blitFramebuffer(0,0,O,te,0,0,O,te,ne,i.NEAREST),l===!0&&(je.length=0,I.length=0,je.push(i.COLOR_ATTACHMENT0+pe),w.depthBuffer&&w.resolveDepthBuffer===!1&&(je.push(Q),I.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,je))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),de)for(let pe=0;pe<b.length;pe++){t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,fe.__webglColorRenderbuffer[pe]);const tt=n.get(b[pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,tt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){const b=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Ie(w){return Math.min(r.maxSamples,w.samples)}function Oe(w){const b=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Pe(w){const b=a.render.frame;h.get(w)!==b&&(h.set(w,b),w.update())}function Qe(w,b){const O=w.colorSpace,te=w.format,ne=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||O!==Ui&&O!==$n&&(st.getTransfer(O)===pt?(te!==on||ne!==wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),b}function Re(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=k,this.setTexture2D=J,this.setTexture2DArray=Y,this.setTexture3D=W,this.setTextureCube=B,this.rebindTextures=Ne,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=gt,this.updateMultisampleRenderTarget=$e,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=Oe}function lg(i,e){function t(n,r=$n){let s;const a=st.getTransfer(r);if(n===wn)return i.UNSIGNED_BYTE;if(n===ta)return i.UNSIGNED_SHORT_4_4_4_4;if(n===na)return i.UNSIGNED_SHORT_5_5_5_1;if(n===fl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ul)return i.BYTE;if(n===hl)return i.SHORT;if(n===dr)return i.UNSIGNED_SHORT;if(n===ea)return i.INT;if(n===li)return i.UNSIGNED_INT;if(n===Tn)return i.FLOAT;if(n===ur)return i.HALF_FLOAT;if(n===pl)return i.ALPHA;if(n===ml)return i.RGB;if(n===on)return i.RGBA;if(n===gl)return i.LUMINANCE;if(n===_l)return i.LUMINANCE_ALPHA;if(n===Li)return i.DEPTH_COMPONENT;if(n===Di)return i.DEPTH_STENCIL;if(n===bl)return i.RED;if(n===ia)return i.RED_INTEGER;if(n===vl)return i.RG;if(n===ra)return i.RG_INTEGER;if(n===sa)return i.RGBA_INTEGER;if(n===Gr||n===Vr||n===Wr||n===$r)if(a===pt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Gr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Vr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Wr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$r)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Gr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Vr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Wr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$r)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===aa||n===oa||n===la||n===ca)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===aa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===la)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ca)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===da||n===ua||n===ha)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===da||n===ua)return a===pt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ha)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===fa||n===pa||n===ma||n===ga||n===_a||n===ba||n===va||n===xa||n===ya||n===Sa||n===Ma||n===Ea||n===wa||n===Ta)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===fa)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===pa)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ma)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ga)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_a)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ba)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===va)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xa)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ya)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Sa)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ma)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ea)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wa)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ta)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xr||n===Aa||n===Ra)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Xr)return a===pt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Aa)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ra)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xl||n===Ca||n===Ia||n===Pa)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Xr)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ca)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ia)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pa)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Pi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const cg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class ug{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const r=new Nt,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Qn({vertexShader:cg,fragmentShader:dg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Dt(new kn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class hg extends Ni{constructor(e,t){super();const n=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const _=new ug,m=t.getContextAttributes();let p=null,S=null;const x=[],v=[],T=new ut;let A=null;const R=new Jt;R.viewport=new xt;const U=new Jt;U.viewport=new xt;const E=[R,U],M=new ff;let L=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let le=x[ee];return le===void 0&&(le=new no,x[ee]=le),le.getTargetRaySpace()},this.getControllerGrip=function(ee){let le=x[ee];return le===void 0&&(le=new no,x[ee]=le),le.getGripSpace()},this.getHand=function(ee){let le=x[ee];return le===void 0&&(le=new no,x[ee]=le),le.getHandSpace()};function z(ee){const le=v.indexOf(ee.inputSource);if(le===-1)return;const xe=x[le];xe!==void 0&&(xe.update(ee.inputSource,ee.frame,c||a),xe.dispatchEvent({type:ee.type,data:ee.inputSource}))}function K(){r.removeEventListener("select",z),r.removeEventListener("selectstart",z),r.removeEventListener("selectend",z),r.removeEventListener("squeeze",z),r.removeEventListener("squeezestart",z),r.removeEventListener("squeezeend",z),r.removeEventListener("end",K),r.removeEventListener("inputsourceschange",J);for(let ee=0;ee<x.length;ee++){const le=v[ee];le!==null&&(v[ee]=null,x[ee].disconnect(le))}L=null,k=null,_.reset(),e.setRenderTarget(p),f=null,d=null,u=null,r=null,S=null,Je.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){s=ee,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){o=ee,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(ee){if(r=ee,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",z),r.addEventListener("selectstart",z),r.addEventListener("selectend",z),r.addEventListener("squeeze",z),r.addEventListener("squeezestart",z),r.addEventListener("squeezeend",z),r.addEventListener("end",K),r.addEventListener("inputsourceschange",J),m.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(T),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,he=null,Le=null;m.depth&&(Le=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=m.stencil?Di:Li,he=m.stencil?Pi:li);const et={colorFormat:t.RGBA8,depthFormat:Le,scaleFactor:s};u=new XRWebGLBinding(r,t),d=u.createProjectionLayer(et),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new di(d.textureWidth,d.textureHeight,{format:on,type:wn,depthTexture:new Zl(d.textureWidth,d.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const xe={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,xe),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new di(f.framebufferWidth,f.framebufferHeight,{format:on,type:wn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Je.setContext(r),Je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function J(ee){for(let le=0;le<ee.removed.length;le++){const xe=ee.removed[le],he=v.indexOf(xe);he>=0&&(v[he]=null,x[he].disconnect(xe))}for(let le=0;le<ee.added.length;le++){const xe=ee.added[le];let he=v.indexOf(xe);if(he===-1){for(let et=0;et<x.length;et++)if(et>=v.length){v.push(xe),he=et;break}else if(v[et]===null){v[et]=xe,he=et;break}if(he===-1)break}const Le=x[he];Le&&Le.connect(xe)}}const Y=new q,W=new q;function B(ee,le,xe){Y.setFromMatrixPosition(le.matrixWorld),W.setFromMatrixPosition(xe.matrixWorld);const he=Y.distanceTo(W),Le=le.projectionMatrix.elements,et=xe.projectionMatrix.elements,Ne=Le[14]/(Le[10]-1),bt=Le[14]/(Le[10]+1),gt=(Le[9]+1)/Le[5],je=(Le[9]-1)/Le[5],I=(Le[8]-1)/Le[0],$e=(et[8]+1)/et[0],Ie=Ne*I,Oe=Ne*$e,Pe=he/(-I+$e),Qe=Pe*-I;if(le.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX(Qe),ee.translateZ(Pe),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert(),Le[10]===-1)ee.projectionMatrix.copy(le.projectionMatrix),ee.projectionMatrixInverse.copy(le.projectionMatrixInverse);else{const Re=Ne+Pe,w=bt+Pe,b=Ie-Qe,O=Oe+(he-Qe),te=gt*bt/w*Re,ne=je*bt/w*Re;ee.projectionMatrix.makePerspective(b,O,te,ne,Re,w),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}}function se(ee,le){le===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(le.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(r===null)return;let le=ee.near,xe=ee.far;_.texture!==null&&(_.depthNear>0&&(le=_.depthNear),_.depthFar>0&&(xe=_.depthFar)),M.near=U.near=R.near=le,M.far=U.far=R.far=xe,(L!==M.near||k!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),L=M.near,k=M.far),R.layers.mask=ee.layers.mask|2,U.layers.mask=ee.layers.mask|4,M.layers.mask=R.layers.mask|U.layers.mask;const he=ee.parent,Le=M.cameras;se(M,he);for(let et=0;et<Le.length;et++)se(Le[et],he);Le.length===2?B(M,R,U):M.projectionMatrix.copy(R.projectionMatrix),ce(ee,M,he)};function ce(ee,le,xe){xe===null?ee.matrix.copy(le.matrixWorld):(ee.matrix.copy(xe.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(le.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(le.projectionMatrix),ee.projectionMatrixInverse.copy(le.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=Da*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(ee){l=ee,d!==null&&(d.fixedFoveation=ee),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ee)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let ve=null;function Be(ee,le){if(h=le.getViewerPose(c||a),g=le,h!==null){const xe=h.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let he=!1;xe.length!==M.cameras.length&&(M.cameras.length=0,he=!0);for(let Ne=0;Ne<xe.length;Ne++){const bt=xe[Ne];let gt=null;if(f!==null)gt=f.getViewport(bt);else{const I=u.getViewSubImage(d,bt);gt=I.viewport,Ne===0&&(e.setRenderTargetTextures(S,I.colorTexture,d.ignoreDepthValues?void 0:I.depthStencilTexture),e.setRenderTarget(S))}let je=E[Ne];je===void 0&&(je=new Jt,je.layers.enable(Ne),je.viewport=new xt,E[Ne]=je),je.matrix.fromArray(bt.transform.matrix),je.matrix.decompose(je.position,je.quaternion,je.scale),je.projectionMatrix.fromArray(bt.projectionMatrix),je.projectionMatrixInverse.copy(je.projectionMatrix).invert(),je.viewport.set(gt.x,gt.y,gt.width,gt.height),Ne===0&&(M.matrix.copy(je.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),he===!0&&M.cameras.push(je)}const Le=r.enabledFeatures;if(Le&&Le.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&u){const Ne=u.getDepthInformation(xe[0]);Ne&&Ne.isValid&&Ne.texture&&_.init(e,Ne,r.renderState)}}for(let xe=0;xe<x.length;xe++){const he=v[xe],Le=x[xe];he!==null&&Le!==void 0&&Le.update(he,le,c||a)}ve&&ve(ee,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),g=null}const Je=new sc;Je.setAnimationLoop(Be),this.setAnimationLoop=function(ee){ve=ee},this.dispose=function(){}}}const vi=new Pn,fg=new yt;function pg(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Xl(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,S,x,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),_(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,S,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Gt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Gt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const S=e.get(p),x=S.envMap,v=S.envMapRotation;x&&(m.envMap.value=x,vi.copy(v),vi.x*=-1,vi.y*=-1,vi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(vi.y*=-1,vi.z*=-1),m.envMapRotation.value.setFromMatrix4(fg.makeRotationFromEuler(vi)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Gt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const S=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function mg(i,e,t,n){let r={},s={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,x){const v=x.program;n.uniformBlockBinding(S,v)}function c(S,x){let v=r[S.id];v===void 0&&(g(S),v=h(S),r[S.id]=v,S.addEventListener("dispose",m));const T=x.program;n.updateUBOMapping(S,T);const A=e.render.frame;s[S.id]!==A&&(d(S),s[S.id]=A)}function h(S){const x=u();S.__bindingPointIndex=x;const v=i.createBuffer(),T=S.__size,A=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,T,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,v),v}function u(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){const x=r[S.id],v=S.uniforms,T=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let A=0,R=v.length;A<R;A++){const U=Array.isArray(v[A])?v[A]:[v[A]];for(let E=0,M=U.length;E<M;E++){const L=U[E];if(f(L,A,E,T)===!0){const k=L.__offset,z=Array.isArray(L.value)?L.value:[L.value];let K=0;for(let J=0;J<z.length;J++){const Y=z[J],W=_(Y);typeof Y=="number"||typeof Y=="boolean"?(L.__data[0]=Y,i.bufferSubData(i.UNIFORM_BUFFER,k+K,L.__data)):Y.isMatrix3?(L.__data[0]=Y.elements[0],L.__data[1]=Y.elements[1],L.__data[2]=Y.elements[2],L.__data[3]=0,L.__data[4]=Y.elements[3],L.__data[5]=Y.elements[4],L.__data[6]=Y.elements[5],L.__data[7]=0,L.__data[8]=Y.elements[6],L.__data[9]=Y.elements[7],L.__data[10]=Y.elements[8],L.__data[11]=0):(Y.toArray(L.__data,K),K+=W.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,x,v,T){const A=S.value,R=x+"_"+v;if(T[R]===void 0)return typeof A=="number"||typeof A=="boolean"?T[R]=A:T[R]=A.clone(),!0;{const U=T[R];if(typeof A=="number"||typeof A=="boolean"){if(U!==A)return T[R]=A,!0}else if(U.equals(A)===!1)return U.copy(A),!0}return!1}function g(S){const x=S.uniforms;let v=0;const T=16;for(let R=0,U=x.length;R<U;R++){const E=Array.isArray(x[R])?x[R]:[x[R]];for(let M=0,L=E.length;M<L;M++){const k=E[M],z=Array.isArray(k.value)?k.value:[k.value];for(let K=0,J=z.length;K<J;K++){const Y=z[K],W=_(Y),B=v%T,se=B%W.boundary,ce=B+se;v+=se,ce!==0&&T-ce<W.storage&&(v+=T-ce),k.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=v,v+=W.storage}}}const A=v%T;return A>0&&(v+=T-A),S.__size=v,S.__cache={},this}function _(S){const x={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(x.boundary=4,x.storage=4):S.isVector2?(x.boundary=8,x.storage=8):S.isVector3||S.isColor?(x.boundary=16,x.storage=12):S.isVector4?(x.boundary=16,x.storage=16):S.isMatrix3?(x.boundary=48,x.storage=48):S.isMatrix4?(x.boundary=64,x.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),x}function m(S){const x=S.target;x.removeEventListener("dispose",m);const v=a.indexOf(x.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function p(){for(const S in r)i.deleteBuffer(r[S]);a=[],r={},s={}}return{bind:l,update:c,dispose:p}}class gg{constructor(e={}){const{canvas:t=Eh(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const S=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Pt,this.toneMapping=Vn,this.toneMappingExposure=1;const v=this;let T=!1,A=0,R=0,U=null,E=-1,M=null;const L=new xt,k=new xt;let z=null;const K=new Ze(0);let J=0,Y=t.width,W=t.height,B=1,se=null,ce=null;const ve=new xt(0,0,Y,W),Be=new xt(0,0,Y,W);let Je=!1;const ee=new so;let le=!1,xe=!1;this.transmissionResolutionScale=1;const he=new yt,Le=new yt,et=new q,Ne=new xt,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let gt=!1;function je(){return U===null?B:1}let I=n;function $e(y,N){return t.getContext(y,N)}try{const y={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Os}`),t.addEventListener("webglcontextlost",ie,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",_e,!1),I===null){const N="webgl2";if(I=$e(N,y),I===null)throw $e(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let Ie,Oe,Pe,Qe,Re,w,b,O,te,ne,Q,fe,de,pe,tt,ae,ye,He,ze,we,it,Ke,_t,D;function me(){Ie=new T0(I),Ie.init(),Ke=new lg(I,Ie),Oe=new v0(I,Ie,e,Ke),Pe=new ag(I,Ie),Oe.reverseDepthBuffer&&d&&Pe.buffers.depth.setReversed(!0),Qe=new C0(I),Re=new qm,w=new og(I,Ie,Pe,Re,Oe,Ke,Qe),b=new y0(v),O=new w0(v),te=new mf(I),_t=new _0(I,te),ne=new A0(I,te,Qe,_t),Q=new P0(I,ne,te,Qe),ze=new I0(I,Oe,w),ae=new x0(Re),fe=new Xm(v,b,O,Ie,Oe,_t,ae),de=new pg(v,Re),pe=new jm,tt=new tg(Ie),He=new g0(v,b,O,Pe,Q,f,l),ye=new rg(v,Q,Oe),D=new mg(I,Qe,Oe,Pe),we=new b0(I,Ie,Qe),it=new R0(I,Ie,Qe),Qe.programs=fe.programs,v.capabilities=Oe,v.extensions=Ie,v.properties=Re,v.renderLists=pe,v.shadowMap=ye,v.state=Pe,v.info=Qe}me();const Z=new hg(v,I);this.xr=Z,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const y=Ie.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=Ie.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(y){y!==void 0&&(B=y,this.setSize(Y,W,!1))},this.getSize=function(y){return y.set(Y,W)},this.setSize=function(y,N,$=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=y,W=N,t.width=Math.floor(y*B),t.height=Math.floor(N*B),$===!0&&(t.style.width=y+"px",t.style.height=N+"px"),this.setViewport(0,0,y,N)},this.getDrawingBufferSize=function(y){return y.set(Y*B,W*B).floor()},this.setDrawingBufferSize=function(y,N,$){Y=y,W=N,B=$,t.width=Math.floor(y*$),t.height=Math.floor(N*$),this.setViewport(0,0,y,N)},this.getCurrentViewport=function(y){return y.copy(L)},this.getViewport=function(y){return y.copy(ve)},this.setViewport=function(y,N,$,j){y.isVector4?ve.set(y.x,y.y,y.z,y.w):ve.set(y,N,$,j),Pe.viewport(L.copy(ve).multiplyScalar(B).round())},this.getScissor=function(y){return y.copy(Be)},this.setScissor=function(y,N,$,j){y.isVector4?Be.set(y.x,y.y,y.z,y.w):Be.set(y,N,$,j),Pe.scissor(k.copy(Be).multiplyScalar(B).round())},this.getScissorTest=function(){return Je},this.setScissorTest=function(y){Pe.setScissorTest(Je=y)},this.setOpaqueSort=function(y){se=y},this.setTransparentSort=function(y){ce=y},this.getClearColor=function(y){return y.copy(He.getClearColor())},this.setClearColor=function(){He.setClearColor(...arguments)},this.getClearAlpha=function(){return He.getClearAlpha()},this.setClearAlpha=function(){He.setClearAlpha(...arguments)},this.clear=function(y=!0,N=!0,$=!0){let j=0;if(y){let F=!1;if(U!==null){const oe=U.texture.format;F=oe===sa||oe===ra||oe===ia}if(F){const oe=U.texture.type,ge=oe===wn||oe===li||oe===dr||oe===Pi||oe===ta||oe===na,Se=He.getClearColor(),Te=He.getClearAlpha(),Ge=Se.r,Ve=Se.g,De=Se.b;ge?(g[0]=Ge,g[1]=Ve,g[2]=De,g[3]=Te,I.clearBufferuiv(I.COLOR,0,g)):(_[0]=Ge,_[1]=Ve,_[2]=De,_[3]=Te,I.clearBufferiv(I.COLOR,0,_))}else j|=I.COLOR_BUFFER_BIT}N&&(j|=I.DEPTH_BUFFER_BIT),$&&(j|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ie,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),He.dispose(),pe.dispose(),tt.dispose(),Re.dispose(),b.dispose(),O.dispose(),Q.dispose(),_t.dispose(),D.dispose(),fe.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Ru),Z.removeEventListener("sessionend",Cu),wi.stop()};function ie(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const y=Qe.autoReset,N=ye.enabled,$=ye.autoUpdate,j=ye.needsUpdate,F=ye.type;me(),Qe.autoReset=y,ye.enabled=N,ye.autoUpdate=$,ye.needsUpdate=j,ye.type=F}function _e(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function qe(y){const N=y.target;N.removeEventListener("dispose",qe),Mt(N)}function Mt(y){Ot(y),Re.remove(y)}function Ot(y){const N=Re.get(y).programs;N!==void 0&&(N.forEach(function($){fe.releaseProgram($)}),y.isShaderMaterial&&fe.releaseShaderCache(y))}this.renderBufferDirect=function(y,N,$,j,F,oe){N===null&&(N=bt);const ge=F.isMesh&&F.matrixWorld.determinant()<0,Se=A_(y,N,$,j,F);Pe.setMaterial(j,ge);let Te=$.index,Ge=1;if(j.wireframe===!0){if(Te=ne.getWireframeAttribute($),Te===void 0)return;Ge=2}const Ve=$.drawRange,De=$.attributes.position;let rt=Ve.start*Ge,lt=(Ve.start+Ve.count)*Ge;oe!==null&&(rt=Math.max(rt,oe.start*Ge),lt=Math.min(lt,(oe.start+oe.count)*Ge)),Te!==null?(rt=Math.max(rt,0),lt=Math.min(lt,Te.count)):De!=null&&(rt=Math.max(rt,0),lt=Math.min(lt,De.count));const At=lt-rt;if(At<0||At===1/0)return;_t.setup(F,j,Se,$,Te);let Et,at=we;if(Te!==null&&(Et=te.get(Te),at=it,at.setIndex(Et)),F.isMesh)j.wireframe===!0?(Pe.setLineWidth(j.wireframeLinewidth*je()),at.setMode(I.LINES)):at.setMode(I.TRIANGLES);else if(F.isLine){let ke=j.linewidth;ke===void 0&&(ke=1),Pe.setLineWidth(ke*je()),F.isLineSegments?at.setMode(I.LINES):F.isLineLoop?at.setMode(I.LINE_LOOP):at.setMode(I.LINE_STRIP)}else F.isPoints?at.setMode(I.POINTS):F.isSprite&&at.setMode(I.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)ci("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),at.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Ie.get("WEBGL_multi_draw"))at.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const ke=F._multiDrawStarts,Ut=F._multiDrawCounts,ct=F._multiDrawCount,mn=Te?te.get(Te).bytesPerElement:1,cr=Re.get(j).currentProgram.getUniforms();for(let jt=0;jt<ct;jt++)cr.setValue(I,"_gl_DrawID",jt),at.render(ke[jt]/mn,Ut[jt])}else if(F.isInstancedMesh)at.renderInstances(rt,At,F.count);else if($.isInstancedBufferGeometry){const ke=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ut=Math.min($.instanceCount,ke);at.renderInstances(rt,At,Ut)}else at.render(rt,At)};function ft(y,N,$){y.transparent===!0&&y.side===Kt&&y.forceSinglePass===!1?(y.side=Gt,y.needsUpdate=!0,Fs(y,N,$),y.side=zn,y.needsUpdate=!0,Fs(y,N,$),y.side=Kt):Fs(y,N,$)}this.compile=function(y,N,$=null){$===null&&($=y),p=tt.get($),p.init(N),x.push(p),$.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),y!==$&&y.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();const j=new Set;return y.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const oe=F.material;if(oe)if(Array.isArray(oe))for(let ge=0;ge<oe.length;ge++){const Se=oe[ge];ft(Se,$,F),j.add(Se)}else ft(oe,$,F),j.add(oe)}),p=x.pop(),j},this.compileAsync=function(y,N,$=null){const j=this.compile(y,N,$);return new Promise(F=>{function oe(){if(j.forEach(function(ge){Re.get(ge).currentProgram.isReady()&&j.delete(ge)}),j.size===0){F(y);return}setTimeout(oe,10)}Ie.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let pn=null;function Hn(y){pn&&pn(y)}function Ru(){wi.stop()}function Cu(){wi.start()}const wi=new sc;wi.setAnimationLoop(Hn),typeof self<"u"&&wi.setContext(self),this.setAnimationLoop=function(y){pn=y,Z.setAnimationLoop(y),y===null?wi.stop():wi.start()},Z.addEventListener("sessionstart",Ru),Z.addEventListener("sessionend",Cu),this.render=function(y,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(N),N=Z.getCamera()),y.isScene===!0&&y.onBeforeRender(v,y,N,U),p=tt.get(y,x.length),p.init(N),x.push(p),Le.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),ee.setFromProjectionMatrix(Le),xe=this.localClippingEnabled,le=ae.init(this.clippingPlanes,xe),m=pe.get(y,S.length),m.init(),S.push(m),Z.enabled===!0&&Z.isPresenting===!0){const oe=v.xr.getDepthSensingMesh();oe!==null&&tl(oe,N,-1/0,v.sortObjects)}tl(y,N,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(se,ce),gt=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,gt&&He.addToRenderList(m,y),this.info.render.frame++,le===!0&&ae.beginShadows();const $=p.state.shadowsArray;ye.render($,y,N),le===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=m.opaque,F=m.transmissive;if(p.setupLights(),N.isArrayCamera){const oe=N.cameras;if(F.length>0)for(let ge=0,Se=oe.length;ge<Se;ge++){const Te=oe[ge];Pu(j,F,y,Te)}gt&&He.render(y);for(let ge=0,Se=oe.length;ge<Se;ge++){const Te=oe[ge];Iu(m,y,Te,Te.viewport)}}else F.length>0&&Pu(j,F,y,N),gt&&He.render(y),Iu(m,y,N);U!==null&&R===0&&(w.updateMultisampleRenderTarget(U),w.updateRenderTargetMipmap(U)),y.isScene===!0&&y.onAfterRender(v,y,N),_t.resetDefaultState(),E=-1,M=null,x.pop(),x.length>0?(p=x[x.length-1],le===!0&&ae.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function tl(y,N,$,j){if(y.visible===!1)return;if(y.layers.test(N.layers)){if(y.isGroup)$=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(N);else if(y.isLight)p.pushLight(y),y.castShadow&&p.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||ee.intersectsSprite(y)){j&&Ne.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Le);const ge=Q.update(y),Se=y.material;Se.visible&&m.push(y,ge,Se,$,Ne.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||ee.intersectsObject(y))){const ge=Q.update(y),Se=y.material;if(j&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Ne.copy(y.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),Ne.copy(ge.boundingSphere.center)),Ne.applyMatrix4(y.matrixWorld).applyMatrix4(Le)),Array.isArray(Se)){const Te=ge.groups;for(let Ge=0,Ve=Te.length;Ge<Ve;Ge++){const De=Te[Ge],rt=Se[De.materialIndex];rt&&rt.visible&&m.push(y,ge,rt,$,Ne.z,De)}}else Se.visible&&m.push(y,ge,Se,$,Ne.z,null)}}const oe=y.children;for(let ge=0,Se=oe.length;ge<Se;ge++)tl(oe[ge],N,$,j)}function Iu(y,N,$,j){const F=y.opaque,oe=y.transmissive,ge=y.transparent;p.setupLightsView($),le===!0&&ae.setGlobalState(v.clippingPlanes,$),j&&Pe.viewport(L.copy(j)),F.length>0&&Ns(F,N,$),oe.length>0&&Ns(oe,N,$),ge.length>0&&Ns(ge,N,$),Pe.buffers.depth.setTest(!0),Pe.buffers.depth.setMask(!0),Pe.buffers.color.setMask(!0),Pe.setPolygonOffset(!1)}function Pu(y,N,$,j){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new di(1,1,{generateMipmaps:!0,type:Ie.has("EXT_color_buffer_half_float")||Ie.has("EXT_color_buffer_float")?ur:wn,minFilter:Wn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));const oe=p.state.transmissionRenderTarget[j.id],ge=j.viewport||L;oe.setSize(ge.z*v.transmissionResolutionScale,ge.w*v.transmissionResolutionScale);const Se=v.getRenderTarget();v.setRenderTarget(oe),v.getClearColor(K),J=v.getClearAlpha(),J<1&&v.setClearColor(16777215,.5),v.clear(),gt&&He.render($);const Te=v.toneMapping;v.toneMapping=Vn;const Ge=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),le===!0&&ae.setGlobalState(v.clippingPlanes,j),Ns(y,$,j),w.updateMultisampleRenderTarget(oe),w.updateRenderTargetMipmap(oe),Ie.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let De=0,rt=N.length;De<rt;De++){const lt=N[De],At=lt.object,Et=lt.geometry,at=lt.material,ke=lt.group;if(at.side===Kt&&At.layers.test(j.layers)){const Ut=at.side;at.side=Gt,at.needsUpdate=!0,Lu(At,$,j,Et,at,ke),at.side=Ut,at.needsUpdate=!0,Ve=!0}}Ve===!0&&(w.updateMultisampleRenderTarget(oe),w.updateRenderTargetMipmap(oe))}v.setRenderTarget(Se),v.setClearColor(K,J),Ge!==void 0&&(j.viewport=Ge),v.toneMapping=Te}function Ns(y,N,$){const j=N.isScene===!0?N.overrideMaterial:null;for(let F=0,oe=y.length;F<oe;F++){const ge=y[F],Se=ge.object,Te=ge.geometry,Ge=j===null?ge.material:j,Ve=ge.group;Se.layers.test($.layers)&&Lu(Se,N,$,Te,Ge,Ve)}}function Lu(y,N,$,j,F,oe){y.onBeforeRender(v,N,$,j,F,oe),y.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),F.onBeforeRender(v,N,$,j,y,oe),F.transparent===!0&&F.side===Kt&&F.forceSinglePass===!1?(F.side=Gt,F.needsUpdate=!0,v.renderBufferDirect($,N,j,F,y,oe),F.side=zn,F.needsUpdate=!0,v.renderBufferDirect($,N,j,F,y,oe),F.side=Kt):v.renderBufferDirect($,N,j,F,y,oe),y.onAfterRender(v,N,$,j,F,oe)}function Fs(y,N,$){N.isScene!==!0&&(N=bt);const j=Re.get(y),F=p.state.lights,oe=p.state.shadowsArray,ge=F.state.version,Se=fe.getParameters(y,F.state,oe,N,$),Te=fe.getProgramCacheKey(Se);let Ge=j.programs;j.environment=y.isMeshStandardMaterial?N.environment:null,j.fog=N.fog,j.envMap=(y.isMeshStandardMaterial?O:b).get(y.envMap||j.environment),j.envMapRotation=j.environment!==null&&y.envMap===null?N.environmentRotation:y.envMapRotation,Ge===void 0&&(y.addEventListener("dispose",qe),Ge=new Map,j.programs=Ge);let Ve=Ge.get(Te);if(Ve!==void 0){if(j.currentProgram===Ve&&j.lightsStateVersion===ge)return Uu(y,Se),Ve}else Se.uniforms=fe.getUniforms(y),y.onBeforeCompile(Se,v),Ve=fe.acquireProgram(Se,Te),Ge.set(Te,Ve),j.uniforms=Se.uniforms;const De=j.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(De.clippingPlanes=ae.uniform),Uu(y,Se),j.needsLights=C_(y),j.lightsStateVersion=ge,j.needsLights&&(De.ambientLightColor.value=F.state.ambient,De.lightProbe.value=F.state.probe,De.directionalLights.value=F.state.directional,De.directionalLightShadows.value=F.state.directionalShadow,De.spotLights.value=F.state.spot,De.spotLightShadows.value=F.state.spotShadow,De.rectAreaLights.value=F.state.rectArea,De.ltc_1.value=F.state.rectAreaLTC1,De.ltc_2.value=F.state.rectAreaLTC2,De.pointLights.value=F.state.point,De.pointLightShadows.value=F.state.pointShadow,De.hemisphereLights.value=F.state.hemi,De.directionalShadowMap.value=F.state.directionalShadowMap,De.directionalShadowMatrix.value=F.state.directionalShadowMatrix,De.spotShadowMap.value=F.state.spotShadowMap,De.spotLightMatrix.value=F.state.spotLightMatrix,De.spotLightMap.value=F.state.spotLightMap,De.pointShadowMap.value=F.state.pointShadowMap,De.pointShadowMatrix.value=F.state.pointShadowMatrix),j.currentProgram=Ve,j.uniformsList=null,Ve}function Du(y){if(y.uniformsList===null){const N=y.currentProgram.getUniforms();y.uniformsList=_s.seqWithValue(N.seq,y.uniforms)}return y.uniformsList}function Uu(y,N){const $=Re.get(y);$.outputColorSpace=N.outputColorSpace,$.batching=N.batching,$.batchingColor=N.batchingColor,$.instancing=N.instancing,$.instancingColor=N.instancingColor,$.instancingMorph=N.instancingMorph,$.skinning=N.skinning,$.morphTargets=N.morphTargets,$.morphNormals=N.morphNormals,$.morphColors=N.morphColors,$.morphTargetsCount=N.morphTargetsCount,$.numClippingPlanes=N.numClippingPlanes,$.numIntersection=N.numClipIntersection,$.vertexAlphas=N.vertexAlphas,$.vertexTangents=N.vertexTangents,$.toneMapping=N.toneMapping}function A_(y,N,$,j,F){N.isScene!==!0&&(N=bt),w.resetTextureUnits();const oe=N.fog,ge=j.isMeshStandardMaterial?N.environment:null,Se=U===null?v.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Ui,Te=(j.isMeshStandardMaterial?O:b).get(j.envMap||ge),Ge=j.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Ve=!!$.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),De=!!$.morphAttributes.position,rt=!!$.morphAttributes.normal,lt=!!$.morphAttributes.color;let At=Vn;j.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(At=v.toneMapping);const Et=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,at=Et!==void 0?Et.length:0,ke=Re.get(j),Ut=p.state.lights;if(le===!0&&(xe===!0||y!==M)){const zt=y===M&&j.id===E;ae.setState(j,y,zt)}let ct=!1;j.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==Ut.state.version||ke.outputColorSpace!==Se||F.isBatchedMesh&&ke.batching===!1||!F.isBatchedMesh&&ke.batching===!0||F.isBatchedMesh&&ke.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&ke.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&ke.instancing===!1||!F.isInstancedMesh&&ke.instancing===!0||F.isSkinnedMesh&&ke.skinning===!1||!F.isSkinnedMesh&&ke.skinning===!0||F.isInstancedMesh&&ke.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&ke.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&ke.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&ke.instancingMorph===!1&&F.morphTexture!==null||ke.envMap!==Te||j.fog===!0&&ke.fog!==oe||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==ae.numPlanes||ke.numIntersection!==ae.numIntersection)||ke.vertexAlphas!==Ge||ke.vertexTangents!==Ve||ke.morphTargets!==De||ke.morphNormals!==rt||ke.morphColors!==lt||ke.toneMapping!==At||ke.morphTargetsCount!==at)&&(ct=!0):(ct=!0,ke.__version=j.version);let mn=ke.currentProgram;ct===!0&&(mn=Fs(j,N,F));let cr=!1,jt=!1,Fr=!1;const vt=mn.getUniforms(),nn=ke.uniforms;if(Pe.useProgram(mn.program)&&(cr=!0,jt=!0,Fr=!0),j.id!==E&&(E=j.id,jt=!0),cr||M!==y){Pe.buffers.depth.getReversed()?(he.copy(y.projectionMatrix),Th(he),Ah(he),vt.setValue(I,"projectionMatrix",he)):vt.setValue(I,"projectionMatrix",y.projectionMatrix),vt.setValue(I,"viewMatrix",y.matrixWorldInverse);const $t=vt.map.cameraPosition;$t!==void 0&&$t.setValue(I,et.setFromMatrixPosition(y.matrixWorld)),Oe.logarithmicDepthBuffer&&vt.setValue(I,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&vt.setValue(I,"isOrthographic",y.isOrthographicCamera===!0),M!==y&&(M=y,jt=!0,Fr=!0)}if(F.isSkinnedMesh){vt.setOptional(I,F,"bindMatrix"),vt.setOptional(I,F,"bindMatrixInverse");const zt=F.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),vt.setValue(I,"boneTexture",zt.boneTexture,w))}F.isBatchedMesh&&(vt.setOptional(I,F,"batchingTexture"),vt.setValue(I,"batchingTexture",F._matricesTexture,w),vt.setOptional(I,F,"batchingIdTexture"),vt.setValue(I,"batchingIdTexture",F._indirectTexture,w),vt.setOptional(I,F,"batchingColorTexture"),F._colorsTexture!==null&&vt.setValue(I,"batchingColorTexture",F._colorsTexture,w));const rn=$.morphAttributes;if((rn.position!==void 0||rn.normal!==void 0||rn.color!==void 0)&&ze.update(F,$,mn),(jt||ke.receiveShadow!==F.receiveShadow)&&(ke.receiveShadow=F.receiveShadow,vt.setValue(I,"receiveShadow",F.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(nn.envMap.value=Te,nn.flipEnvMap.value=Te.isCubeTexture&&Te.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&N.environment!==null&&(nn.envMapIntensity.value=N.environmentIntensity),jt&&(vt.setValue(I,"toneMappingExposure",v.toneMappingExposure),ke.needsLights&&R_(nn,Fr),oe&&j.fog===!0&&de.refreshFogUniforms(nn,oe),de.refreshMaterialUniforms(nn,j,B,W,p.state.transmissionRenderTarget[y.id]),_s.upload(I,Du(ke),nn,w)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(_s.upload(I,Du(ke),nn,w),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&vt.setValue(I,"center",F.center),vt.setValue(I,"modelViewMatrix",F.modelViewMatrix),vt.setValue(I,"normalMatrix",F.normalMatrix),vt.setValue(I,"modelMatrix",F.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const zt=j.uniformsGroups;for(let $t=0,nl=zt.length;$t<nl;$t++){const Ti=zt[$t];D.update(Ti,mn),D.bind(Ti,mn)}}return mn}function R_(y,N){y.ambientLightColor.needsUpdate=N,y.lightProbe.needsUpdate=N,y.directionalLights.needsUpdate=N,y.directionalLightShadows.needsUpdate=N,y.pointLights.needsUpdate=N,y.pointLightShadows.needsUpdate=N,y.spotLights.needsUpdate=N,y.spotLightShadows.needsUpdate=N,y.rectAreaLights.needsUpdate=N,y.hemisphereLights.needsUpdate=N}function C_(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(y,N,$){Re.get(y.texture).__webglTexture=N,Re.get(y.depthTexture).__webglTexture=$;const j=Re.get(y);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=$===void 0,j.__autoAllocateDepthBuffer||Ie.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(y,N){const $=Re.get(y);$.__webglFramebuffer=N,$.__useDefaultFramebuffer=N===void 0};const I_=I.createFramebuffer();this.setRenderTarget=function(y,N=0,$=0){U=y,A=N,R=$;let j=!0,F=null,oe=!1,ge=!1;if(y){const Te=Re.get(y);if(Te.__useDefaultFramebuffer!==void 0)Pe.bindFramebuffer(I.FRAMEBUFFER,null),j=!1;else if(Te.__webglFramebuffer===void 0)w.setupRenderTarget(y);else if(Te.__hasExternalTextures)w.rebindTextures(y,Re.get(y.texture).__webglTexture,Re.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const De=y.depthTexture;if(Te.__boundDepthTexture!==De){if(De!==null&&Re.has(De)&&(y.width!==De.image.width||y.height!==De.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(y)}}const Ge=y.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(ge=!0);const Ve=Re.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Ve[N])?F=Ve[N][$]:F=Ve[N],oe=!0):y.samples>0&&w.useMultisampledRTT(y)===!1?F=Re.get(y).__webglMultisampledFramebuffer:Array.isArray(Ve)?F=Ve[$]:F=Ve,L.copy(y.viewport),k.copy(y.scissor),z=y.scissorTest}else L.copy(ve).multiplyScalar(B).floor(),k.copy(Be).multiplyScalar(B).floor(),z=Je;if($!==0&&(F=I_),Pe.bindFramebuffer(I.FRAMEBUFFER,F)&&j&&Pe.drawBuffers(y,F),Pe.viewport(L),Pe.scissor(k),Pe.setScissorTest(z),oe){const Te=Re.get(y.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+N,Te.__webglTexture,$)}else if(ge){const Te=Re.get(y.texture),Ge=N;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Te.__webglTexture,$,Ge)}else if(y!==null&&$!==0){const Te=Re.get(y.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Te.__webglTexture,$)}E=-1},this.readRenderTargetPixels=function(y,N,$,j,F,oe,ge){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Re.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ge!==void 0&&(Se=Se[ge]),Se){Pe.bindFramebuffer(I.FRAMEBUFFER,Se);try{const Te=y.texture,Ge=Te.format,Ve=Te.type;if(!Oe.textureFormatReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Oe.textureTypeReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=y.width-j&&$>=0&&$<=y.height-F&&I.readPixels(N,$,j,F,Ke.convert(Ge),Ke.convert(Ve),oe)}finally{const Te=U!==null?Re.get(U).__webglFramebuffer:null;Pe.bindFramebuffer(I.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(y,N,$,j,F,oe,ge){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Re.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ge!==void 0&&(Se=Se[ge]),Se){const Te=y.texture,Ge=Te.format,Ve=Te.type;if(!Oe.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Oe.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=y.width-j&&$>=0&&$<=y.height-F){Pe.bindFramebuffer(I.FRAMEBUFFER,Se);const De=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,De),I.bufferData(I.PIXEL_PACK_BUFFER,oe.byteLength,I.STREAM_READ),I.readPixels(N,$,j,F,Ke.convert(Ge),Ke.convert(Ve),0);const rt=U!==null?Re.get(U).__webglFramebuffer:null;Pe.bindFramebuffer(I.FRAMEBUFFER,rt);const lt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await wh(I,lt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,De),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,oe),I.deleteBuffer(De),I.deleteSync(lt),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(y,N=null,$=0){y.isTexture!==!0&&(ci("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,y=arguments[1]);const j=Math.pow(2,-$),F=Math.floor(y.image.width*j),oe=Math.floor(y.image.height*j),ge=N!==null?N.x:0,Se=N!==null?N.y:0;w.setTexture2D(y,0),I.copyTexSubImage2D(I.TEXTURE_2D,$,0,0,ge,Se,F,oe),Pe.unbindTexture()};const P_=I.createFramebuffer(),L_=I.createFramebuffer();this.copyTextureToTexture=function(y,N,$=null,j=null,F=0,oe=null){y.isTexture!==!0&&(ci("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,y=arguments[1],N=arguments[2],oe=arguments[3]||0,$=null),oe===null&&(F!==0?(ci("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),oe=F,F=0):oe=0);let ge,Se,Te,Ge,Ve,De,rt,lt,At;const Et=y.isCompressedTexture?y.mipmaps[oe]:y.image;if($!==null)ge=$.max.x-$.min.x,Se=$.max.y-$.min.y,Te=$.isBox3?$.max.z-$.min.z:1,Ge=$.min.x,Ve=$.min.y,De=$.isBox3?$.min.z:0;else{const rn=Math.pow(2,-F);ge=Math.floor(Et.width*rn),Se=Math.floor(Et.height*rn),y.isDataArrayTexture?Te=Et.depth:y.isData3DTexture?Te=Math.floor(Et.depth*rn):Te=1,Ge=0,Ve=0,De=0}j!==null?(rt=j.x,lt=j.y,At=j.z):(rt=0,lt=0,At=0);const at=Ke.convert(N.format),ke=Ke.convert(N.type);let Ut;N.isData3DTexture?(w.setTexture3D(N,0),Ut=I.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(w.setTexture2DArray(N,0),Ut=I.TEXTURE_2D_ARRAY):(w.setTexture2D(N,0),Ut=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,N.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,N.unpackAlignment);const ct=I.getParameter(I.UNPACK_ROW_LENGTH),mn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),cr=I.getParameter(I.UNPACK_SKIP_PIXELS),jt=I.getParameter(I.UNPACK_SKIP_ROWS),Fr=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Et.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Et.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ge),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ve),I.pixelStorei(I.UNPACK_SKIP_IMAGES,De);const vt=y.isDataArrayTexture||y.isData3DTexture,nn=N.isDataArrayTexture||N.isData3DTexture;if(y.isDepthTexture){const rn=Re.get(y),zt=Re.get(N),$t=Re.get(rn.__renderTarget),nl=Re.get(zt.__renderTarget);Pe.bindFramebuffer(I.READ_FRAMEBUFFER,$t.__webglFramebuffer),Pe.bindFramebuffer(I.DRAW_FRAMEBUFFER,nl.__webglFramebuffer);for(let Ti=0;Ti<Te;Ti++)vt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Re.get(y).__webglTexture,F,De+Ti),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Re.get(N).__webglTexture,oe,At+Ti)),I.blitFramebuffer(Ge,Ve,ge,Se,rt,lt,ge,Se,I.DEPTH_BUFFER_BIT,I.NEAREST);Pe.bindFramebuffer(I.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(F!==0||y.isRenderTargetTexture||Re.has(y)){const rn=Re.get(y),zt=Re.get(N);Pe.bindFramebuffer(I.READ_FRAMEBUFFER,P_),Pe.bindFramebuffer(I.DRAW_FRAMEBUFFER,L_);for(let $t=0;$t<Te;$t++)vt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,rn.__webglTexture,F,De+$t):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,rn.__webglTexture,F),nn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,zt.__webglTexture,oe,At+$t):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,zt.__webglTexture,oe),F!==0?I.blitFramebuffer(Ge,Ve,ge,Se,rt,lt,ge,Se,I.COLOR_BUFFER_BIT,I.NEAREST):nn?I.copyTexSubImage3D(Ut,oe,rt,lt,At+$t,Ge,Ve,ge,Se):I.copyTexSubImage2D(Ut,oe,rt,lt,Ge,Ve,ge,Se);Pe.bindFramebuffer(I.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else nn?y.isDataTexture||y.isData3DTexture?I.texSubImage3D(Ut,oe,rt,lt,At,ge,Se,Te,at,ke,Et.data):N.isCompressedArrayTexture?I.compressedTexSubImage3D(Ut,oe,rt,lt,At,ge,Se,Te,at,Et.data):I.texSubImage3D(Ut,oe,rt,lt,At,ge,Se,Te,at,ke,Et):y.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,oe,rt,lt,ge,Se,at,ke,Et.data):y.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,oe,rt,lt,Et.width,Et.height,at,Et.data):I.texSubImage2D(I.TEXTURE_2D,oe,rt,lt,ge,Se,at,ke,Et);I.pixelStorei(I.UNPACK_ROW_LENGTH,ct),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,mn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,cr),I.pixelStorei(I.UNPACK_SKIP_ROWS,jt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Fr),oe===0&&N.generateMipmaps&&I.generateMipmap(Ut),Pe.unbindTexture()},this.copyTextureToTexture3D=function(y,N,$=null,j=null,F=0){return y.isTexture!==!0&&(ci("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,j=arguments[1]||null,y=arguments[2],N=arguments[3],F=arguments[4]||0),ci('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(y,N,$,j,F)},this.initRenderTarget=function(y){Re.get(y).__webglFramebuffer===void 0&&w.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?w.setTextureCube(y,0):y.isData3DTexture?w.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?w.setTexture2DArray(y,0):w.setTexture2D(y,0),Pe.unbindTexture()},this.resetState=function(){A=0,R=0,U=null,Pe.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}}const ht={clear:{id:"clear",fogColor:1448740,fogDensity:.022,skyColor:8295608,groundColor:2761758,hemiIntensity:.85,keyColor:16770238,keyIntensity:1.55,rimColor:7115460,rimIntensity:.55,particleColor:14275264,particleOpacity:.14,particleSize:.08,velocity:{x:.18,y:.08,z:.04},swirl:.15},darkness:{id:"darkness",fogColor:790811,fogDensity:.052,skyColor:3886960,groundColor:1053464,hemiIntensity:.55,keyColor:9349580,keyIntensity:.9,rimColor:6061224,rimIntensity:.65,particleColor:10466508,particleOpacity:.5,particleSize:.28,velocity:{x:.55,y:.05,z:.12},swirl:.35},sandstorm:{id:"sandstorm",fogColor:3879204,fogDensity:.044,skyColor:12757382,groundColor:4010016,hemiIntensity:.8,keyColor:16766883,keyIntensity:1.45,rimColor:13215605,rimIntensity:.5,particleColor:15127475,particleOpacity:.72,particleSize:.14,velocity:{x:-5.4,y:-.65,z:.3},swirl:.4},scorched_earth:{id:"scorched_earth",fogColor:2823184,fogDensity:.036,skyColor:14248760,groundColor:3675404,hemiIntensity:.78,keyColor:16751186,keyIntensity:1.65,rimColor:16734763,rimIntensity:.9,particleColor:16747576,particleOpacity:.88,particleSize:.16,velocity:{x:.35,y:1.65,z:.1},swirl:.55},cleansing_rain:{id:"cleansing_rain",fogColor:1253936,fogDensity:.038,skyColor:7251401,groundColor:1582384,hemiIntensity:.75,keyColor:12115186,keyIntensity:1.25,rimColor:5417172,rimIntensity:.75,particleColor:11197429,particleOpacity:.7,particleSize:.14,velocity:{x:-.9,y:-6.8,z:.1},swirl:.05},arcane_winds:{id:"arcane_winds",fogColor:1512491,fogDensity:.035,skyColor:9335513,groundColor:1841203,hemiIntensity:.8,keyColor:11923698,keyIntensity:1.4,rimColor:10186495,rimIntensity:.95,particleColor:10089215,particleOpacity:.8,particleSize:.18,velocity:{x:1.4,y:.95,z:-.25},swirl:1.15}},_g={star_clear:ht.clear,gilded_noon:{...ht.clear,fogColor:13214810,keyColor:16769696},chaff_gale:{...ht.sandstorm,fogColor:7034150},summer_thunder:{...ht.cleansing_rain,fogColor:1185574,fogDensity:.04,keyColor:11451360,rimColor:8228816},scorch_smoke:{...ht.scorched_earth,fogColor:2366488,fogDensity:.046},glass_sleet:{...ht.cleansing_rain,fogColor:1187115,fogDensity:.032,keyColor:13954303,rimColor:8964341,particleColor:14480127,particleOpacity:.82,particleSize:.17,velocity:{x:-2.4,y:-4.2,z:.2},swirl:.25},rime_hush:{...ht.darkness,fogColor:1581100,fogDensity:.042,keyColor:12768488,rimColor:9349580,particleColor:15134970,particleOpacity:.62,particleSize:.26,velocity:{x:.35,y:-.35,z:.08},swirl:.45},thaw_gale:{...ht.scorched_earth,fogColor:2365716,fogDensity:.034,keyColor:16761208,rimColor:16747074,particleColor:16757606,particleOpacity:.82,particleSize:.16,velocity:{x:-3.6,y:.65,z:.2},swirl:.65},bell_fog:{...ht.arcane_winds,fogColor:1515051,fogDensity:.044,keyColor:13163248,rimColor:10076136,particleColor:14412280,particleOpacity:.68,particleSize:.24,velocity:{x:.55,y:.25,z:.1},swirl:.85},wyrms_breath:{...ht.darkness,fogColor:2498580,fogDensity:.036,keyColor:16769190,rimColor:14264398,particleColor:16244636,particleOpacity:.68,particleSize:.22,velocity:{x:.45,y:.4,z:.1},swirl:.6},hearth_ash:ht.scorched_earth,harvest_wind:ht.sandstorm,sun_glare:ht.clear,still_dawn:ht.clear,sky_clear:{...ht.clear,fogColor:1713971,fogDensity:.016,keyColor:16774364,rimColor:12575728,particleColor:16055295,particleOpacity:.28,particleSize:.14,velocity:{x:-1.2,y:.1,z:.1},swirl:.2},becalm:{...ht.darkness,fogColor:9210500,fogDensity:.05,keyColor:15262938,rimColor:12236460,particleColor:15921128,particleOpacity:.4,particleSize:.3,velocity:{x:0,y:-.04,z:0},swirl:.05},squall_line:{...ht.cleansing_rain,fogColor:1317924,fogDensity:.038,keyColor:12110552,rimColor:8365762,particleColor:13622760,particleOpacity:.78,particleSize:.15,velocity:{x:-5.2,y:-3.4,z:.3},swirl:.55},drag_tide:{...ht.darkness,fogColor:1845808,fogDensity:.04,keyColor:11125960,rimColor:4153198,particleColor:14083302,particleOpacity:.55,particleSize:.22,velocity:{x:.2,y:-1.8,z:.05},swirl:.35},cloud_surge:{...ht.darkness,fogColor:12110036,fogDensity:.055,keyColor:15003380,rimColor:9416900,particleColor:15922936,particleOpacity:.5,particleSize:.32,velocity:{x:.35,y:.9,z:.1},swirl:.6},lamp_clear:{...ht.clear},chalk_still:{...ht.darkness,fogColor:10131600,fogDensity:.045,keyColor:14210248,rimColor:9080726,particleColor:13223612,particleOpacity:.45,particleSize:.12,velocity:{x:.05,y:-.25,z:.02},swirl:.08},lead_squall:{...ht.cleansing_rain,fogColor:2763824,fogDensity:.04,keyColor:11843774,rimColor:7107194,particleColor:10396586,particleOpacity:.75,particleSize:.14,velocity:{x:-3.6,y:-4.2,z:.2},swirl:.4},vault_hush:{...ht.darkness,fogColor:1973282,fogDensity:.05,keyColor:15255696,rimColor:5984584,particleColor:15785136,particleOpacity:.3,particleSize:.08,velocity:{x:0,y:.15,z:0},swirl:.05},audit_glare:{...ht.clear,fogColor:15263456,fogDensity:.02,keyColor:16777215,rimColor:14210767,particleColor:16777215,particleOpacity:.2,particleSize:.06,velocity:{x:0,y:.3,z:0},swirl:.1}};function _o(i){return i?ht[i]??_g[i]??ht.clear:ht.clear}class Uc{constructor(e,t,n,r){P(this,"scene");P(this,"fog");P(this,"hemiLight");P(this,"keyLight");P(this,"rimLight");P(this,"targetPreset",ht.clear);P(this,"tmpColor",new Ze);P(this,"disposed",!1);this.scene=e,this.hemiLight=t,this.keyLight=n,this.rimLight=r,this.fog=new io(this.targetPreset.fogColor,this.targetPreset.fogDensity),this.scene.fog=this.fog,this.scene.background=null,this.applyImmediate(this.targetPreset)}setWeather(e){this.targetPreset=_o(e)}getWeatherId(){return this.targetPreset.id}applyImmediate(e){this.fog.color.setHex(e.fogColor),this.fog.density=e.fogDensity,this.hemiLight.color.setHex(e.skyColor),this.hemiLight.groundColor.setHex(e.groundColor),this.hemiLight.intensity=e.hemiIntensity,this.keyLight.color.setHex(e.keyColor),this.keyLight.intensity=e.keyIntensity,this.rimLight.color.setHex(e.rimColor),this.rimLight.intensity=e.rimIntensity}update(e){if(this.disposed)return;const t=this.targetPreset,n=Math.min(1,e*3.5);this.tmpColor.setHex(t.fogColor),this.fog.color.lerp(this.tmpColor,n),this.fog.density+=(t.fogDensity-this.fog.density)*n,this.tmpColor.setHex(t.skyColor),this.hemiLight.color.lerp(this.tmpColor,n),this.tmpColor.setHex(t.groundColor),this.hemiLight.groundColor.lerp(this.tmpColor,n),this.hemiLight.intensity+=(t.hemiIntensity-this.hemiLight.intensity)*n,this.tmpColor.setHex(t.keyColor),this.keyLight.color.lerp(this.tmpColor,n),this.keyLight.intensity+=(t.keyIntensity-this.keyLight.intensity)*n,this.tmpColor.setHex(t.rimColor),this.rimLight.color.lerp(this.tmpColor,n),this.rimLight.intensity+=(t.rimIntensity-this.rimLight.intensity)*n}dispose(){this.disposed||(this.disposed=!0,this.scene.fog=null)}}const kc=new Map;function vn(i,e,t){let n=kc.get(i);return n||(n=document.createElement("canvas"),n.width=n.height=e,t(n.getContext("2d"),e),kc.set(i,n)),n}function vs(i){let e=i*2654435761;return()=>(e=(e*16807+11)%2147483647,Math.abs(e)/2147483647)}function er(i,e){i.beginPath(),e.forEach(([t,n],r)=>r?i.lineTo(t,n):i.moveTo(t,n)),i.closePath()}const Nc=new WeakMap;function bg(i,e,t){let n=Nc.get(i);n||Nc.set(i,n=new Map);const r=`${e}:${t}`;let s=n.get(r);if(!s){s=document.createElement("canvas"),s.width=i.width,s.height=i.height;const a=s.getContext("2d");a.drawImage(i,0,0),a.globalCompositeOperation="source-atop",a.fillStyle=`rgba(${e},${t})`,a.fillRect(0,0,s.width,s.height),n.set(r,s)}return s}const Fc=[["#c4701f","#7c3510","#eba43e"],["#9e3f1b","#571a0c","#c8622a"],["#c0942c","#7d5815","#e8c55c"],["#836024","#4a3212","#ac8743"]];function vg(i){if(i===2){const n=[[0,-.46],[.08,-.26],[.2,-.31],[.17,-.11],[.44,-.19],[.34,-.03],[.45,.05],[.21,.13],[.24,.25],[.02,.2]];return[...n,...n.slice(1,-1).reverse().map(([r,s])=>[-r,s])]}const e=[],t=[];for(let n=0;n<=48;n++){const r=n/48,s=Math.pow(Math.sin(Math.PI*Math.pow(r,.82)),.85),a=i===0?.66+.44*Math.pow(Math.abs(Math.sin(r*Math.PI*3.6)),.6):1+.09*(r*13%1),o=(i===0?.27:.25)*s*a,l=.035*Math.sin(r*Math.PI),c=.32-r*.8;e.push([l+o,c]),t.push([l-o,c])}return[...e,...t.reverse()]}function xg(i,e){const t=i%3,n=Math.floor(i/3)%Fc.length;return vn(`leaf:${t}:${n}:${e}`,128,(r,s)=>{const[a,o,l]=Fc[n],c=vs(i+3);r.translate(s/2,s/2),r.scale(s,s),r.lineCap="round",r.lineJoin="round";const h=vg(t),u=g=>t===2?0:.035*Math.sin((.32-g)/.8*Math.PI);r.strokeStyle="#3c2109",r.lineWidth=.028,r.beginPath(),r.moveTo(u(.2),.2),r.quadraticCurveTo(.01,.36,.06,.47),r.stroke(),r.save(),er(r,h),r.clip();const d=r.createLinearGradient(-.4,.3,.35,-.4);d.addColorStop(0,o),d.addColorStop(.55,a),d.addColorStop(1,l),r.fillStyle=d,r.fillRect(-.5,-.5,1,1),r.fillStyle="rgba(255,224,150,0.2)",r.beginPath(),r.moveTo(u(.32),.34),r.quadraticCurveTo(.08,-.08,0,-.5),r.lineTo(.5,-.5),r.lineTo(.5,.34),r.fill();for(let g=0;g<26;g++)r.fillStyle=`rgba(62,28,8,${.12+c()*.3})`,r.beginPath(),r.arc(c()*.7-.35,c()*.75-.42,.006+c()*.022,0,Math.PI*2),r.fill();r.strokeStyle="rgba(92,44,10,0.45)",r.lineWidth=.075,er(r,h),r.stroke(),e&&(r.fillStyle="rgba(214,192,146,0.42)",r.fillRect(-.5,-.5,1,1)),r.restore(),r.strokeStyle=e?"rgba(96,62,24,0.8)":"rgba(72,30,8,0.72)",r.lineWidth=.022,r.beginPath(),r.moveTo(u(.3),.3),r.quadraticCurveTo(.055,-.08,u(-.4),-.4),r.stroke(),r.lineWidth=.011;const f=t===2?.3:.18;for(let g=0;g<4;g++){const _=.18-g*.14;for(const m of[-1,1]){const p=u(_);r.beginPath(),r.moveTo(p,_),r.quadraticCurveTo(p+m*f*.5,_-.04,p+m*f*(1-g*.16),_-.13),r.stroke()}}r.strokeStyle="rgba(46,21,6,0.88)",r.lineWidth=.02,er(r,h),r.stroke()})}function yg(i,e){return vn(`page:${i%3}:${e}`,128,(t,n)=>{const r=vs(i%3);t.scale(n/128,n/128);const s=[[30,14],[62,18],[100,12],[96,46],[102,78],[98,114],[66,108],[28,116],[33,82],[26,48]],a=t.createLinearGradient(26,12,102,116);if(a.addColorStop(0,"#f1e8cf"),a.addColorStop(.55,"#d8cba9"),a.addColorStop(1,"#ab9a76"),t.fillStyle=a,er(t,s),t.fill(),!e){t.strokeStyle="rgba(46,34,22,0.62)",t.lineWidth=2.2;for(let o=30;o<102;o+=9){let l=38;for(;l<86;){const c=4+r()*12;t.beginPath(),t.moveTo(l,o),t.lineTo(Math.min(l+c,90),o+r()*1.6-.8),t.stroke(),l+=c+4}}}t.strokeStyle="rgba(60,44,26,0.8)",t.lineWidth=2.4,er(t,s),t.stroke()})}function Sg(i){return vn(`ash:${i%4}`,64,(e,t)=>{const n=vs(i%4+11),r=[];for(let a=0;a<17;a++){const o=a/17*Math.PI*2,l=t*(a%2?.1+n()*.18:.24+n()*.24);r.push([t/2+Math.cos(o)*l,t/2+Math.sin(o)*l*.6])}const s=e.createLinearGradient(12,12,52,52);s.addColorStop(0,"#d8d2c8"),s.addColorStop(.5,"#8f877e"),s.addColorStop(1,"#4b4440"),e.fillStyle=s,er(e,r),e.fill(),e.strokeStyle="rgba(40,34,30,0.35)",e.lineWidth=1.2,e.stroke()})}function Mg(i){return vn(`chaff:${i%3}`,96,e=>{const t=i%3*8-8;e.lineCap="round";const n=e.createLinearGradient(6,48,90,48);n.addColorStop(0,"#8a6a26"),n.addColorStop(.5,"#e0bd66"),n.addColorStop(1,"#f6dfa0"),e.fillStyle=n,e.strokeStyle="rgba(92,66,20,0.8)",e.lineWidth=2,e.beginPath(),e.moveTo(6,50),e.quadraticCurveTo(48,36+t,90,46),e.quadraticCurveTo(48,50+t,6,50),e.fill(),e.stroke(),e.beginPath(),e.moveTo(52,45+t/2),e.quadraticCurveTo(66,30+t,82,26+t),e.stroke()})}function xs(i,e,t,n,r){const s=i.createRadialGradient(e,t,0,e,t,n);for(const[a,o]of r)s.addColorStop(a,o);i.fillStyle=s,i.fillRect(e-n,t-n,n*2,n*2)}function bo(i){return vn(`blob:${i}`,64,e=>{xs(e,32,32,32,[[0,`rgba(${i},1)`],[.45,`rgba(${i},0.5)`],[1,`rgba(${i},0)`]])})}function vo(i){return vn(`snow:${i}`,64,e=>{const t=(n,r,s,a)=>xs(e,n,r,s,[[0,`rgba(255,255,255,${a})`],[.55,`rgba(236,244,255,${a*.75})`],[1,"rgba(220,234,255,0)"]]);if(i===0){t(32,32,24,1);return}if(i===1){t(28,30,17,1),t(39,36,14,.95),t(33,23,11,.9),t(23,40,9,.8);return}t(32,32,20,.4),e.strokeStyle="rgba(250,253,255,0.96)",e.lineCap="round",e.lineWidth=3.4,e.translate(32,32);for(let n=0;n<6;n++)e.beginPath(),e.moveTo(0,0),e.lineTo(0,-25),e.moveTo(0,-13),e.lineTo(-7,-20),e.moveTo(0,-13),e.lineTo(7,-20),e.stroke(),e.rotate(Math.PI/3)})}function ys(i){return vn(`streak:${i}`,128,e=>{const t=e.createLinearGradient(0,0,0,128);t.addColorStop(0,`rgba(${i},0)`),t.addColorStop(.75,`rgba(${i},0.6)`),t.addColorStop(.95,`rgba(${i},1)`),t.addColorStop(1,`rgba(${i},0)`),e.fillStyle=t,e.beginPath(),e.moveTo(64,0),e.quadraticCurveTo(96,112,64,128),e.quadraticCurveTo(32,112,64,0),e.fill()})}function xo(){return vn("ember",64,i=>{xs(i,32,32,32,[[0,"rgba(255,250,220,1)"],[.16,"rgba(255,206,96,1)"],[.34,"rgba(255,112,32,0.7)"],[1,"rgba(190,40,0,0)"]])})}function Eg(i){return vn(`flame:${i}`,128,e=>{const t=e.createRadialGradient(64,92,4,64,78,62);t.addColorStop(0,i?"rgba(236,255,240,1)":"rgba(255,252,222,1)"),t.addColorStop(.3,i?"rgba(150,255,186,0.95)":"rgba(255,205,80,0.95)"),t.addColorStop(.68,i?"rgba(48,200,120,0.55)":"rgba(238,108,24,0.6)"),t.addColorStop(1,i?"rgba(10,120,70,0)":"rgba(170,36,0,0)"),e.fillStyle=t,e.beginPath(),e.moveTo(66,6),e.bezierCurveTo(54,40,100,62,98,92),e.bezierCurveTo(96,132,32,132,30,92),e.bezierCurveTo(29,68,50,60,50,42),e.bezierCurveTo(60,50,70,30,66,6),e.fill()})}function yo(i,e){return vn(`puff:${i}:${e%3}`,128,t=>{const n=vs(e%3+29);for(let r=0;r<34;r++){const s=n()*Math.PI*2,a=Math.sqrt(n())*36,o=12+n()*15;xs(t,64+Math.cos(s)*a,64+Math.sin(s)*a*.8,o,[[0,`rgba(${i},0.3)`],[.6,`rgba(${i},0.16)`],[1,`rgba(${i},0)`]])}})}const So=55,wg={darkness:{wind:45,what:"puffs",count:9},sandstorm:{wind:-330,what:"sand",count:70},scorched_earth:{wind:60,what:"embers",count:24},cleansing_rain:{wind:-90,what:"rain",count:60},arcane_winds:{wind:170,what:"motes",count:24},gilded_noon:{wind:40,what:"motes",count:14},chaff_gale:{wind:-300,what:"chaff",count:26},summer_thunder:{wind:-340,what:"rain",count:70,lightning:!0},scorch_smoke:{wind:90,what:"smoke",count:9},wyrms_breath:{wind:35,what:"puffs",count:9},rime_hush:{wind:20,what:"snow",count:24},glass_sleet:{wind:-170,what:"sleet",count:55},thaw_gale:{wind:-270,what:"embers",count:24},bell_fog:{wind:40,what:"puffs",count:11},becalm:{wind:5,what:"puffs",count:8},squall_line:{wind:-370,what:"rain",count:75,lightning:!0},drag_tide:{wind:30,what:"rain",count:36},cloud_surge:{wind:90,what:"puffs",count:12},chalk_still:{wind:4,what:"ash",count:18},lead_squall:{wind:-310,what:"rain",count:65},vault_hush:{wind:4,what:"motes",count:14},audit_glare:{wind:15,what:"motes",count:12}};function Tg(i){const e=Math.sin(i*.53)+.7*Math.sin(i*1.31+1.7)+.4*Math.sin(i*2.9+.4);return Math.max(0,e)/2.1}const Ag={leaves:{fall:48,carry:1,flutter:58,drag:2.2,lift:.3},pages:{fall:34,carry:.8,flutter:64,drag:1.6,lift:.28},chaff:{fall:26,carry:1.1,flutter:46,drag:3,lift:.22},ash:{fall:24,carry:.6,flutter:24,drag:2,lift:.16},snow:{fall:46,carry:.75,flutter:24,drag:2.4,lift:.1},rain:{fall:940,carry:.95,flutter:0,drag:8,lift:0},sleet:{fall:420,carry:1,flutter:10,drag:6,lift:0},sand:{fall:30,carry:1.7,flutter:40,drag:5,lift:.05},embers:{fall:-78,carry:.55,flutter:36,drag:2,lift:.14},motes:{fall:-11,carry:.28,flutter:26,drag:1.4,lift:.05},puffs:{fall:-3,carry:.55,flutter:8,drag:1,lift:0},smoke:{fall:-16,carry:.65,flutter:12,drag:1,lift:.04}},Er=420,Bc=.55,xi=-50,Oc=70;class Hc{constructor(e,t,n=Math.random){P(this,"pieces");P(this,"placed",!1);this.kind=e,this.random=n,this.pieces=Array.from({length:t},(r,s)=>({x:0,y:0,depth:(s+n())/t,vx:0,vy:0,angle:n()*Math.PI*2,spin:(n()-.5)*3.2,flip:n()*Math.PI*2,flipRate:(1.4+n()*2.6)*(n()<.5?-1:1),phase:n()*Math.PI*2,variant:Math.floor(n()*12)}))}visible(e){const t=Math.max(.65,Math.min(1,e.width/1280*1.6));return Math.ceil(this.pieces.length*t)}update(e,t,n,r){const s=Ag[this.kind],a=Math.min(1,Math.abs(n.speed)/320);if(!this.placed){this.placed=!0;for(const o of this.pieces)o.x=r.left+this.random()*r.width,o.y=xi+this.random()*(Er-xi),o.vx=n.speed*s.carry,o.vy=s.fall}for(const o of this.pieces){const l=.65+o.depth*.6,c=Math.sin(e*2.1+o.phase)*s.flutter+Math.sin(e*5.3+o.phase*2.7)*s.flutter*a,h=n.speed*s.carry*l+c,u=s.fall*l+Math.cos(e*2.6+o.phase*1.3)*s.flutter*.6-n.gust*Math.abs(n.speed)*s.lift,d=Math.min(1,t*s.drag*(.7+o.depth*.6));o.vx+=(h-o.vx)*d,o.vy+=(u-o.vy)*d,o.x+=o.vx*t*Bc,o.y+=o.vy*t*Bc;const f=Math.hypot(o.vx,o.vy);o.angle+=o.spin*t*(.25+Math.min(3.5,f/90)),o.flip+=o.flipRate*t*(.45+Math.min(2.6,f/150)),this.recycle(o,n,r,s)}}recycle(e,t,n,r){const s=n.left-Oc,a=n.left+n.width+Oc;if(!(e.x<s||e.x>a||e.y>Er||e.y<xi-40))return;const l=r.fall<0;Math.abs(t.speed)*r.carry>110&&this.random()<.7?(e.x=t.speed>0?s+4:a-4,e.y=xi+this.random()*(Er-xi)*.8):(e.x=n.left+this.random()*n.width,e.y=l?Er-this.random()*110:xi+this.random()*30),e.vx=t.speed*r.carry,e.vy=r.fall,e.depth=this.random()}draw(e,t,n,r,s,a,o){const l=this.visible(n);for(let c=0;c<l;c++){const h=this.pieces[Math.floor(c*this.pieces.length/l)],u=Math.max(0,Math.min(1,(Er-h.y)/110,(h.y-xi+40)/50));u<=0||(e.save(),e.translate(r(h.x),s(h.y)),this.drawPiece(e,h,t,a,u,o),e.restore())}}drawPiece(e,t,n,r,s,a){const o=t.depth,l=(u,d,f,g)=>{e.globalAlpha=Math.max(0,Math.min(1,g*s)),e.drawImage(u,-d/2,-f/2,d,f)},c=u=>bg(u,a,.28),h=()=>e.rotate(Math.atan2(-t.vx,t.vy));switch(this.kind){case"leaves":case"pages":case"chaff":{const u=Math.cos(t.flip),d=(this.kind==="leaves"?12+o*10:this.kind==="pages"?13+o*11:12+o*10)*r;e.rotate(t.angle+Math.sin(n*2.1+t.phase)*.5),e.transform(1,0,Math.sin(t.flip*.7)*.28,1,0,0),e.scale(1,Math.max(.14,Math.abs(u)));const f=this.kind==="leaves"?xg(t.variant,u<0):this.kind==="pages"?yg(t.variant,u<0):Mg(t.variant);l(c(f),d,d,.72+o*.23);break}case"ash":{const u=(4+o*5)*r;e.rotate(t.angle),e.scale(1,Math.max(.2,Math.abs(Math.cos(t.flip)))),l(c(Sg(t.variant)),u,u,.45+o*.3);break}case"snow":{const u=(3+o*o*4.5)*r;l(c(vo(t.variant%2)),u,u,.6+o*.3);break}case"sleet":if(t.variant%3===0){const u=(3+o*4)*r;l(c(vo(1)),u,u,.65);break}h(),l(c(ys("214,236,255")),(1.4+o)*r,(9+o*12)*r,.32+o*.24);break;case"rain":h(),l(c(ys("196,216,236")),(1.2+o*1.2)*r,(14+o*22)*r,.45+o*.3);break;case"sand":h(),l(c(ys("232,206,158")),(1.2+o*1.4)*r,(7+o*16)*r,.24+o*.28);break;case"embers":{const u=(4+o*5)*r;h(),e.globalCompositeOperation="lighter",l(xo(),u,u*1.9,.55+.25*Math.sin(n*9+t.phase));break}case"motes":{const u=(3+o*3.5)*r;e.globalCompositeOperation="lighter",l(bo("255,232,180"),u,u,.3+.22*Math.sin(n*2+t.phase));break}case"puffs":case"smoke":{const u=(130+o*170)*r,d=this.kind==="smoke";e.rotate(t.angle*.06),l(yo(d?"72,62,58":"214,222,232",t.variant),u*1.5,u*.7,d?.6:.34);break}}}}const zc=.56,Gc=.48,Mo=.68,Vc=.15,Wc=.22;function Eo(i,e){const t=document.createElement("canvas");t.width=i,t.height=e;const n=t.getContext("2d");return n.imageSmoothingQuality="high",[t,n]}function Rg(i,e){const t=i.naturalWidth||1280,n=i.naturalHeight||720,[r,s]=Eo(t,n);s.drawImage(i,0,0,t,n);const[a,o]=Eo(Math.round(t*zc),Math.round(n*zc));o.drawImage(i,0,0,a.width,a.height);const[l,c]=Eo(t,n);[[0,0],[1,.4],[-1,-.4],[.4,-1],[-.4,1]].forEach(([d,f],g)=>{c.globalAlpha=1/(g+1),c.drawImage(a,d-2,f-2,t+4,n+4)}),c.globalAlpha=1,c.globalCompositeOperation="destination-in",c.fillStyle=wo(c,n,[[0,1],[Gc,1],[Mo,0]],"0,0,0"),c.fillRect(0,0,t,n),s.drawImage(l,0,0),s.globalCompositeOperation="saturation",s.fillStyle=wo(s,n,[[0,Wc],[Gc,Wc],[Mo,0]],"128,128,128"),s.fillRect(0,0,t,n),s.globalCompositeOperation="source-over";const u=e.split(",").map(d=>Math.round(Number(d)+(235-Number(d))*.22)).join(",");return s.fillStyle=wo(s,n,[[0,Vc*.3],[.5,Vc],[Mo,0]],u),s.fillRect(0,0,t,n),r}function wo(i,e,t,n){const r=i.createLinearGradient(0,0,0,e);for(const[s,a]of t)r.addColorStop(s,`rgba(${n},${a})`);return r}const tr=12,$c=1e3/30,Cg={leaves:0,cloth:1,water:2,sky:3};function Xc(i,e,t,n,r=.42){const s=Math.max(i/t,e/n),a=t*s,o=n*s;return{x:(i-a)*.5,y:(e-o)*r,w:a,h:o}}function Ig(i){var t;const e=((t=i.split("/").pop())==null?void 0:t.replace(/\.\w+$/,""))??"";return ku[e]}function qc(i){var t;const e=(t=/assets\/art\/(.+)\.\w+(?:\?.*)?$/.exec(i))==null?void 0:t[1];return e?Nu[e]:void 0}const Pg=`
attribute vec2 pos;
uniform vec2 size;
uniform vec4 rect;
varying vec2 uv;
void main() {
  uv = (pos * size - rect.xy) / rect.zw;
  gl_Position = vec4(pos.x * 2.0 - 1.0, 1.0 - pos.y * 2.0, 0.0, 1.0);
}`,Lg=`
precision highp float;
varying vec2 uv;
uniform sampler2D img;
uniform float t;
uniform float force;
uniform vec4 zone[${tr}];
uniform float mode[${tr}];

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y) - 0.5;
}

void main() {
  vec2 shift = vec2(0.0);
  float cover = 0.0;
  for (int i = 0; i < ${tr}; i++) {
    vec4 z = zone[i];
    if (z.z <= 0.0) continue;
    float m = 1.0 - smoothstep(0.55, 1.0, length((uv - z.xy) / z.zw));
    if (m <= 0.0) continue;
    vec2 d;
    if (mode[i] < 0.5) {
      float gust = 0.7 + 0.3 * sin(t * 0.7 + z.x * 9.0);
      d = vec2(noise(uv * 46.0 + vec2(t * 2.1, 0.0)), noise(uv * 46.0 + vec2(7.3, t * 1.7)))
        * 0.0095 * gust * force + vec2(sin(t * 1.3 + uv.y * 14.0) * 0.0022 * gust * force, 0.0);
    } else if (mode[i] < 1.5) {
      float wave = sin(uv.x * 70.0 + uv.y * 34.0 - t * 3.2 + z.x * 20.0);
      d = vec2(wave * 0.0026, wave * 0.0034) * force;
    } else if (mode[i] < 2.5) {
      // Mostly vertical, so piers and pillars standing in the water stay straight.
      d = vec2(sin(uv.y * 160.0 - t * 2.2) * 0.0005,
               noise(uv * vec2(40.0, 120.0) + vec2(0.0, t * 1.4)) * 0.0045);
    } else {
      d = vec2(noise(uv * 9.0 + vec2(t * 0.22, 0.0)), noise(uv * 9.0 + vec2(3.1, t * 0.17)))
        * vec2(0.01, 0.006);
    }
    shift += d * m;
    cover = max(cover, m);
  }
  if (cover <= 0.0 || uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) discard;
  float a = smoothstep(0.0, 0.25, cover);
  gl_FragColor = vec4(texture2D(img, uv + shift).rgb * a, a);
}`,yi=Math.random;class Yc{constructor(e,t={}){P(this,"warpCanvas");P(this,"fxCanvas");P(this,"ctx");P(this,"gl",null);P(this,"program",null);P(this,"image",null);P(this,"texture",null);P(this,"paused",!1);P(this,"anchorY");P(this,"art");P(this,"painting",null);P(this,"transform","");P(this,"retireTimer",null);P(this,"air",jc);P(this,"scene",null);P(this,"emitters",[]);P(this,"weatherId","");P(this,"weather",null);P(this,"weatherSwarm",null);P(this,"weatherBolts",[]);P(this,"windBase",So);P(this,"wind",{speed:So,gust:0});P(this,"swayTime",0);P(this,"rafId",null);P(this,"lastFrame",0);P(this,"time",0);P(this,"url","");P(this,"disposed",!1);var n,r,s,a,o,l;this.art=t.art??!1,this.anchorY=this.art?.5:.42,this.warpCanvas=document.createElement("canvas"),this.fxCanvas=document.createElement("canvas"),this.warpCanvas.className=this.art?"ash-art-fx":"ab-arena-fx",this.fxCanvas.className=this.warpCanvas.className,(r=(n=this.warpCanvas).setAttribute)==null||r.call(n,"aria-hidden","true"),(a=(s=this.fxCanvas).setAttribute)==null||a.call(s,"aria-hidden","true"),e.append(this.warpCanvas,this.fxCanvas),this.ctx=((l=(o=this.fxCanvas).getContext)==null?void 0:l.call(o,"2d"))??null}setBackdrop(e){if(this.disposed||e===this.url||typeof Image>"u")return;this.url=e;const t=new Image;t.onload=()=>{var n;if(!(this.disposed||this.url!==e)){if(this.image=t,this.air=Dg(t),this.art)this.texture=t,this.scene=qc(e)??null;else{const r=Rg(t,this.air);this.texture=r,this.showPainting(r),this.scene=Ig(e)??null}this.emitters=(((n=this.scene)==null?void 0:n.effects)??[]).map(Kc),this.initWarp(),this.start()}},t.src=e}setWeather(e){var n;const t=e??"";t!==this.weatherId&&(this.weatherId=t,this.weather=wg[t]??null,this.weatherSwarm=this.weather?new Hc(this.weather.what,this.weather.count):null,this.weatherBolts=(n=this.weather)!=null&&n.lightning?[[.36,.1],[.66,.14]].map(([r,s])=>Kc({kind:"lightning",u:r,v:s})):[])}setTransform(e){this.transform=e,this.painting&&(this.painting.style.transform=e),this.warpCanvas.style.transform=e,this.fxCanvas.style.transform=e}place(e,t,n,r){for(const s of[this.warpCanvas,this.fxCanvas])Object.assign(s.style,{left:`${e}px`,top:`${t}px`,width:`${n}px`,height:`${r}px`})}setPaused(e){this.paused=e,e?(this.rafId!==null&&cancelAnimationFrame(this.rafId),this.rafId=null,this.lastFrame=0):this.image&&this.start()}dispose(){var e,t,n,r,s,a,o,l;this.disposed||(this.disposed=!0,this.rafId!==null&&cancelAnimationFrame(this.rafId),this.rafId=null,(t=(e=this.gl)==null?void 0:e.getExtension("WEBGL_lose_context"))==null||t.loseContext(),this.gl=null,this.retireTimer!==null&&clearTimeout(this.retireTimer),(r=(n=this.painting)==null?void 0:n.remove)==null||r.call(n),(a=(s=this.warpCanvas).remove)==null||a.call(s),(l=(o=this.fxCanvas).remove)==null||l.call(o))}showPainting(e){var n;const t=this.painting;this.painting=e,e.className="ab-arena-bg-soft",e.setAttribute("aria-hidden","true"),e.style.transform=this.transform,(n=this.warpCanvas.parentElement)==null||n.insertBefore(e,this.warpCanvas),t?requestAnimationFrame(()=>e.classList.add("is-ready")):e.classList.add("is-ready"),this.retireTimer!==null&&clearTimeout(this.retireTimer),this.retireTimer=setTimeout(()=>{var r;(r=this.warpCanvas.parentElement)==null||r.querySelectorAll(".ab-arena-bg-soft").forEach(s=>s!==this.painting&&s.remove())},600)}initWarp(){var s,a,o;const e=((s=this.scene)==null?void 0:s.warps)??[];if(this.warpCanvas.style.display=e.length?"":"none",!e.length||!this.texture)return;this.gl??(this.gl=((o=(a=this.warpCanvas).getContext)==null?void 0:o.call(a,"webgl"))??null);const t=this.gl;if(!t)return;if(!this.program){const l=t.createProgram();for(const[h,u]of[[t.VERTEX_SHADER,Pg],[t.FRAGMENT_SHADER,Lg]]){const d=t.createShader(h);t.shaderSource(d,u),t.compileShader(d),t.attachShader(l,d)}if(t.linkProgram(l),!t.getProgramParameter(l,t.LINK_STATUS)){console.warn("[AshmereBattlefield] Backdrop shader failed:",t.getProgramInfoLog(l)),this.gl=null;return}t.useProgram(l),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),t.STATIC_DRAW);const c=t.getAttribLocation(l,"pos");t.enableVertexAttribArray(c),t.vertexAttribPointer(c,2,t.FLOAT,!1,0,0),t.bindTexture(t.TEXTURE_2D,t.createTexture()),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),this.program=l}try{t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,this.texture)}catch{this.warpCanvas.style.display="none";return}const n=new Float32Array(tr*4),r=new Float32Array(tr);e.slice(0,tr).forEach((l,c)=>{n.set([l.u,l.v,l.ru,l.rv],c*4),r[c]=Cg[l.kind]}),t.uniform4fv(t.getUniformLocation(this.program,"zone"),n),t.uniform1fv(t.getUniformLocation(this.program,"mode"),r)}start(){if(this.rafId!==null||this.paused||typeof requestAnimationFrame>"u")return;const e=t=>{if(this.disposed||(this.rafId=requestAnimationFrame(e),t-this.lastFrame<$c-2))return;const n=this.lastFrame?Math.min(.1,(t-this.lastFrame)/1e3):$c/1e3;this.lastFrame=t,this.time+=n,this.render(n)};this.rafId=requestAnimationFrame(e)}render(e){var v,T;const t=this.image,n=this.fxCanvas.clientWidth,r=this.fxCanvas.clientHeight;if(!t||!n||!r)return;const s=window.devicePixelRatio||1,a=(A,R)=>{const U=Math.round(n*R),E=Math.round(r*R);(A.width!==U||A.height!==E)&&(A.width=U,A.height=E)};a(this.warpCanvas,Math.min(s,1.5)),a(this.fxCanvas,Math.min(s,2));const o=t.naturalWidth||1280,l=t.naturalHeight||720;this.windBase+=((((v=this.weather)==null?void 0:v.wind)??So)-this.windBase)*Math.min(1,e*1.2);const c=Tg(this.time);this.wind={speed:this.windBase*(.65+c*1.2),gust:c};const h=.75+Math.min(1.4,Math.abs(this.wind.speed)/260);this.swayTime+=e*(.5+h*.5);const u=this.gl;if(u&&this.program&&((T=this.scene)!=null&&T.warps.length)){const A=this.warpCanvas.width,R=this.warpCanvas.height,U=Xc(A,R,o,l,this.anchorY);u.viewport(0,0,A,R),u.uniform2f(u.getUniformLocation(this.program,"size"),A,R),u.uniform4f(u.getUniformLocation(this.program,"rect"),U.x,U.y,U.w,U.h),u.uniform1f(u.getUniformLocation(this.program,"t"),this.swayTime%600),u.uniform1f(u.getUniformLocation(this.program,"force"),h),u.drawArrays(u.TRIANGLE_STRIP,0,4)}const d=this.ctx;if(!d)return;const f=this.fxCanvas.width,g=this.fxCanvas.height,_=Xc(f,g,o,l,this.anchorY);d.clearRect(0,0,f,g);const m={u:-_.x/_.w,v:-_.y/_.h,w:f/_.w,h:g/_.h},p=A=>_.x+A*_.w,S=A=>_.y+A*_.h,x=_.h/720;this.weather&&this.drawHaze(d,this.weatherId,f,g);for(const A of this.emitters)this.drawEffect(d,A,e,m,p,S,x);this.weatherSwarm&&this.drawSwarm(d,this.weatherSwarm,e,m,p,S,x);for(const A of this.weatherBolts)this.drawEffect(d,A,e,m,p,S,x);d.globalAlpha=1,d.globalCompositeOperation="source-over"}dot(e,t,n,r,s,a,o){this.stamp(e,bo(t),n,r,s*2,a*2,o)}stamp(e,t,n,r,s,a,o,l=0){if(!(o<=0)){if(e.globalAlpha=Math.min(1,o),!l){e.drawImage(t,n-s/2,r-a/2,s,a);return}e.save(),e.translate(n,r),e.rotate(l),e.drawImage(t,-s/2,-a/2,s,a),e.restore()}}drawHaze(e,t,n,r){e.globalCompositeOperation="source-over",e.globalAlpha=.16,e.fillStyle=kg(_o(t).fogColor),e.fillRect(0,0,n,r)}drawSwarm(e,t,n,r,s,a,o){const l={left:r.u*1280,width:r.w*1280};e.globalCompositeOperation="source-over",t.update(this.time,n,this.wind,l),t.draw(e,this.time,l,c=>s(c/1280),c=>a(c/720),o,this.air)}drawEffect(e,{effect:t,particles:n,swarm:r},s,a,o,l,c){const h=this.time;switch(e.globalCompositeOperation="source-over",t.kind){case"fire":case"lamp":{e.globalCompositeOperation="lighter";const u=o(t.u),d=l(t.v),f=t.u*97+t.v*53,g=.72+.16*Math.sin(h*11+f)+.12*Math.sin(h*23+f*2.7),_=t.size??1;if(t.kind==="lamp"){const v=34*_*c*(.92+g*.12);this.dot(e,"255,186,92",u,d,v,v,.34*g);break}const m=t.green?"120,255,170":"255,178,74",p=c*_,S=Math.max(-.5,Math.min(.5,this.wind.speed/600));this.dot(e,m,u,d,70*p*(.9+g*.15),70*p*(.9+g*.15),.3*g);const x=Eg(!!t.green);for(const v of n){v.age+=s*(1.1+v.r),v.age>=1&&(v.age-=1);const T=v.age;if(v.r>.68){const E=Math.sin(h*5+v.r*30)*14*p*T+S*70*p*T,M=(7-T*3)*p,L=t.green?bo(m):xo();this.stamp(e,L,u+(v.x-.5)*24*p+E,d-T*100*p,M,M*1.5,1-T,S);continue}const A=(34-T*16)*(.8+v.r*.5)*p,R=u+(v.x-.5)*20*p*(1-T*.5)+S*30*p*T,U=S*.8+Math.sin(h*7+v.r*40)*.18;this.stamp(e,x,R,d+8*p-T*26*p-A*.28,A*.7,A,Math.sin(T*Math.PI)*.62,U)}break}case"smoke":{const u=t.dark?"62,52,48":"196,200,208",d=this.wind.speed*.35;for(const f of n){f.age+=s*.14,f.age>=1&&(f.age-=1);const g=o(t.u)+(f.age*d+Math.sin(h*.9+f.r*20)*7)*c,_=l(t.v)-f.age*110*c,m=(20+f.age*74)*c,p=Math.sin(f.age*Math.PI)*(t.dark?.9:.6);this.stamp(e,yo(u,Math.floor(f.r*3)),g,_,m,m,p,f.r*6+h*(f.r-.5)*.5)}break}case"mist":{for(const u of n){u.x=nr(u.x+(.012+u.r*.018)*s);const d=a.u-.15+u.x*(a.w+.3),f=t.v+(u.y-.5)*.07+Math.sin(h*.3+u.r*25)*.008,g=yo("206,214,224",Math.floor(u.r*3));this.stamp(e,g,o(d),l(f),(300+u.r*240)*c,(66+u.r*56)*c,t.alpha*Math.sin(u.x*Math.PI)*2.2)}break}case"fall":{r&&this.drawSwarm(e,r,s,a,o,l,c);break}case"motes":{e.globalCompositeOperation="lighter";for(const u of n){u.x=nr(u.x+Math.sin(h*.4+u.r*30)*.03*s+.008*s),u.y=nr(u.y-(.01+u.r*.02)*s);const d=(1.4+u.r*1.6)*c;this.dot(e,"255,230,170",o(t.u+u.x*t.w),l(t.v+u.y*t.h),d,d,.4*Math.sin(u.y*Math.PI)*(.6+.4*Math.sin(h*2+u.r*50)))}break}case"embers":{e.globalCompositeOperation="lighter";for(const u of n){u.y=nr(u.y-(.08+u.r*.16)*s),u.x=nr(u.x+Math.sin(h*1.6+u.r*30)*.02*s);const d=(4+u.r*5)*c,f=o(t.u+u.x*t.w),g=l(t.v+u.y*t.h);this.stamp(e,xo(),f,g,d,d*1.5,Math.sin(u.y*Math.PI)*.75,this.wind.speed/500)}break}case"glint":{e.globalCompositeOperation="lighter";for(const u of n){u.age+=s*(.25+u.r*.35),u.age>=1&&(u.age-=1,u.x=yi(),u.y=yi());const d=Math.max(0,Math.sin(u.age*Math.PI*3-Math.PI*2)),f=o(t.u+u.x*t.w),g=l(t.v+u.y*t.h),_=(5+u.r*6)*c*d;this.dot(e,"255,248,220",f,g,_,1.4*c,d),this.dot(e,"255,248,220",f,g,1.4*c,_,d)}break}case"drip":{const u=ys("186,224,232");for(const d of n){d.y=nr(d.y+(.8+d.r*.6)*s);const f=o(t.u+d.x*t.w),g=l(t.v+d.y*t.h),_=(14+d.r*18)*c;this.stamp(e,u,f,g-_/2,3.4*c,_,.7*Math.sin(d.y*Math.PI)),d.r>.6&&this.stamp(e,vo(0),f,g,4.5*c,4.5*c,.45*Math.sin(d.y*Math.PI))}break}case"lightning":{const u=n[0];u.age+=s;const d=4+u.r*9;if(u.age>d+.45){u.age=0,u.r=yi();break}const f=u.age-d;if(f<0)break;const g=f<.1?1:f<.18?.25:Math.max(0,1-(f-.18)*3.7);e.globalCompositeOperation="lighter",this.dot(e,"190,205,255",o(t.u),l(t.v),300*c,170*c,g*.6);break}}}}const jc="120,120,128";function Dg(i){try{const e=document.createElement("canvas");e.width=e.height=1;const t=e.getContext("2d"),n=i.naturalHeight;t.drawImage(i,0,n*.18,i.naturalWidth,n*.36,0,0,1,1);const[r,s,a]=t.getImageData(0,0,1,1).data;return[r,s,a].map(o=>Math.round(o/16)*16).join(",")}catch{return jc}}function Kc(i){return i.kind==="fall"?{effect:i,particles:[],swarm:new Hc(i.what,i.count)}:{effect:i,particles:Ug(i)}}function Ug(i){const e="count"in i?i.count:i.kind==="fire"?16:i.kind==="smoke"||i.kind==="mist"?9:i.kind==="lightning"?1:0;return Array.from({length:e},(t,n)=>({x:yi(),y:yi(),r:yi(),age:i.kind==="lightning"?0:(n+yi())/e}))}function nr(i){return i-Math.floor(i)}function kg(i){return`#${i.toString(16).padStart(6,"0")}`}const Ng=[".art-plate img.art-img",".art-district-banner img.art-img",".hero-bleed-media img.art-img",".art-lightbox-inner img"].join(",");function Fg(){if(typeof document>"u"||!document.documentElement||typeof MutationObserver>"u"||typeof ResizeObserver>"u"||typeof IntersectionObserver>"u")return;const i=new Map;let e=!1;const t=()=>{e=!1;for(const[n,r]of i)n.isConnected||(r(),i.delete(n));document.querySelectorAll(Ng).forEach(n=>{i.has(n)||i.set(n,Bg(n))})};new MutationObserver(()=>{e||(e=!0,requestAnimationFrame(t))}).observe(document.documentElement,{childList:!0,subtree:!0}),t()}function Bg(i){let e=null,t=!0;const n=()=>e==null?void 0:e.place(i.offsetLeft,i.offsetTop,i.offsetWidth,i.offsetHeight),r=()=>{const o=i.currentSrc||i.src;!i.naturalWidth||!i.parentElement||!qc(o)||(e??(e=new Yc(i.parentElement,{art:!0})),e.setBackdrop(o),e.setPaused(!t),n())},s=new ResizeObserver(n);s.observe(i);const a=new IntersectionObserver(o=>{t=o[o.length-1].isIntersecting,e==null||e.setPaused(!t)});return a.observe(i),i.addEventListener("load",r),i.complete&&r(),()=>{i.removeEventListener("load",r),s.disconnect(),a.disconnect(),e==null||e.dispose(),e=null}}const Zc=["humanoid","mechanical","undead","magic","aquatic","elemental","beast","critter","flying","dragonkin","brass_automaton","harvest_born","hollowed_year","court_clockwork","glass_frozen","unnamed_echo","drag_wrought","wind_born","sky_beast","assessor_clerk","ledger_construct","chalk_echo"],Ss={humanoid:"Humanoid",mechanical:"Mechanical",undead:"Undead",magic:"Magic",aquatic:"Aquatic",elemental:"Elemental",beast:"Beast",critter:"Critter",flying:"Flying",dragonkin:"Dragonkin",brass_automaton:"Brass Automaton",harvest_born:"Harvest-Born",hollowed_year:"Hollowed Year",court_clockwork:"Court-Clockwork",glass_frozen:"Glass-Frozen",unnamed_echo:"Unnamed Echo",drag_wrought:"Drag-Wrought",wind_born:"Wind-Born",sky_beast:"Sky-Beast",assessor_clerk:"Assessor-Clerk",ledger_construct:"Ledger-Construct",chalk_echo:"Chalk-Echo"};class Qt extends Error{constructor(t,n,r){super(t);P(this,"url");P(this,"status");this.name="DataLoadError",this.url=n,this.status=r}}const Jc=/^[a-z0-9][a-z0-9-]*$/i;function ni(i){return i!==null&&typeof i=="object"&&!Array.isArray(i)}function Og(i,e){if(!ni(i))throw new Qt("core.json root must be a JSON object.",e);if(i.schemaVersion!==1)throw new Qt(`core.json unsupported schemaVersion: ${String(i.schemaVersion)} (expected 1).`,e);if(!ni(i.weathers)||!ni(i.statuses)||!ni(i.abilities))throw new Qt("core.json is missing required weathers, statuses, or abilities tables.",e);return i}function Hg(i,e,t){if(!ni(i))throw new Qt(`${e}.json root must be a JSON object.`,t);if(i.schemaVersion!==1)throw new Qt(`${e}.json unsupported schemaVersion: ${String(i.schemaVersion)} (expected 1).`,t);if(i.bookId!==e)throw new Qt(`${e}.json bookId "${String(i.bookId)}" does not match requested "${e}".`,t);if(!ni(i.arenas)||!ni(i.units)||!ni(i.encounters))throw new Qt(`${e}.json is missing required arenas, units, or encounters tables.`,t);return i}function zg(i){const e=i.indexOf(":");if(e<=0)return null;const t=i.slice(0,e).trim();return Jc.test(t)?t:null}function Qc(i,e){return{core:i,book:e,getUnit(t){const n=e.units[t];if(!n)throw new Error(`Unit "${t}" not found in book "${e.bookId}".`);return n},getAbility(t){const n=i.abilities[t];if(!n)throw new Error(`Ability "${t}" not found in core.json.`);return n},getStatus(t){const n=i.statuses[t];if(!n)throw new Error(`Status "${t}" not found in core.json.`);return n},getWeather(t){const n=i.weathers[t];if(!n)throw new Error(`Weather "${t}" not found in core.json.`);return n},getArena(t){const n=e.arenas[t];if(!n)throw new Error(`Arena "${t}" not found in book "${e.bookId}".`);return n},getEncounter(t){const n=e.encounters[t];if(!n)throw new Error(`Encounter "${t}" not found in book "${e.bookId}".`);return n},getTrinket(t){var n;return(n=e.trinkets)==null?void 0:n[t]},getLevelCap(){return typeof e.levelCap=="number"&&e.levelCap>=1?Math.floor(e.levelCap):25},getWeatherDisplayName(t){var n,r;return((n=e.weatherDisplayNames)==null?void 0:n[t])??((r=i.weathers[t])==null?void 0:r.name)??t},getFamilyDisplayName(t){var n;return((n=e.familyDisplayNames)==null?void 0:n[t])??Ss[t]}}}function To(i={}){const e=(i.baseUrl??"assets/data").replace(/\/+$/,"");let t=null;const n=new Map,r=new Map;function s(){const h=i.fetchImpl??globalThis.fetch;if(typeof h!="function")throw new Error("No fetch implementation available for AshmereBattlefield data loader.");return h}async function a(h){const u=s();let d;try{d=await u(h)}catch(f){const g=f instanceof Error?f.message:String(f);throw new Qt(`Network error fetching "${h}": ${g}`,h)}if(!d.ok)throw new Qt(`Failed to fetch "${h}": HTTP ${d.status} ${d.statusText}`.trim(),h,d.status);try{return await d.json()}catch(f){const g=f instanceof Error?f.message:String(f);throw new Qt(`Invalid JSON in "${h}": ${g}`,h)}}async function o(){if(!t){const h=`${e}/core.json`;t=a(h).then(u=>Og(u,h)).catch(u=>{throw t=null,u})}return t}async function l(h){const u=h.trim();if(!Jc.test(u))throw new Qt(`Invalid bookId "${h}".`,`${e}/${h}.json`);let d=n.get(u);if(!d){const f=`${e}/${u}.json`;d=a(f).then(g=>Hg(g,u,f)).catch(g=>{throw n.delete(u),r.delete(u),g}),n.set(u,d)}return d}function c(h){const u=h.trim();let d=r.get(u);return d||(d=Promise.all([o(),l(u)]).then(([f,g])=>Qc(f,g)).catch(f=>{throw r.delete(u),f}),r.set(u,d)),d}return{loadCore:o,loadBook:l,loadContentPack:c,preload(h="ashmere"){return c(h)},clearCache(){t=null,n.clear(),r.clear()},getCachedBookIds(){return Array.from(n.keys())}}}const wr=To();function Gg(){return wr.loadCore()}function Vg(i){return wr.loadBook(i)}function Wg(i){return wr.loadContentPack(i)}function $g(i="ashmere"){return wr.preload(i)}function Xg(){wr.clearCache()}const ir=1,Si=1,en=30;function xn(i,e=en){const t=Math.max(Si,Math.min(en,Math.floor(e)));return Math.max(Si,Math.min(t,Math.floor(i)))}function Tr(i){return i>=14?8:i>=13?7:i>=12?6:i>=11?5:i>=10?4:i>=9?3:i>=8?2:i>=7?1:0}function Ao(i){return 1+Tr(i)*.1}function Mi(i,e,t=1,n=1){const r=xn(e),s=t>0?t:1,a=n>0?n:1;return{maxHp:Math.round((100+i.hp*5*r*s)*a),power:Math.round(i.power*r*s),speed:Math.round(i.speed*r*s)}}function Ar(i,e=en){const t=Math.max(Si,Math.min(en,Math.floor(e))),n=xn(i,t);return n>=t?0:100*n}function qg(i){const e=xn(i);let t=0;for(let n=1;n<e;n++)t+=Ar(n);return t}function ed(i,e,t=en){const n=Math.max(Si,Math.min(en,Math.floor(t))),r=xn(i.level,n),s=i.rank??1,a=i.hpMultiplier??1,o=Mi(i.baseStats,r,s,a),l=Math.max(0,Math.floor(i.xp)),c=Math.max(0,Math.floor(e));let h=r,u=l+c;for(;h<n;){const f=Ar(h,n);if(u<f)break;u-=f,h+=1}h>=n&&(u=0);const d=Mi(i.baseStats,h,s,a);return{unitId:i.unitId,xpGained:c,oldLevel:r,newLevel:h,oldXp:l,newXp:u,leveledUp:h>r,levelsGained:h-r,oldStats:o,newStats:d}}function td(i,e,t=en){if(i.length===0)return[];const n=Math.floor(Math.max(0,e)/i.length);return i.map(r=>ed(r,n,t))}const Rr="ASHMERE1:",Wt="ashmere:surveyor",nd=["ashmere:surveyor","ashmere:lantern-jack","ashmere:ash-wisp","ashmere:brine-hound","ashmere:sluice-crow"],Yg={"ashmere:surveyor":{name:"The Surveyor",family:"humanoid",baseStats:{hp:8,power:8,speed:8},hpMultiplier:2},"ashmere:lantern-jack":{name:"Lantern-Jack",family:"mechanical",baseStats:{hp:9,power:9,speed:6},hpMultiplier:1},"ashmere:ash-wisp":{name:"Ash-Wisp",family:"magic",baseStats:{hp:7,power:9,speed:8},hpMultiplier:1},"ashmere:brine-hound":{name:"Brine-Hound",family:"aquatic",baseStats:{hp:9,power:8,speed:7},hpMultiplier:1},"ashmere:sluice-crow":{name:"Sluice-Crow",family:"flying",baseStats:{hp:6,power:8,speed:10},hpMultiplier:1}};function id(i,e){if(e&&e.book.units[i]){const t=e.getUnit(i);return{name:t.name,family:t.family,baseStats:t.baseStats,hpMultiplier:t.hpMultiplier??1}}return Yg[i]??{name:i,family:"humanoid",baseStats:{hp:8,power:8,speed:8},hpMultiplier:1}}function rr(i,e,t="ashmere"){const n=i.map(r=>{const s={unitId:r,level:1,xp:0,hp:0,rank:1};return s.hp=yn(s,e),s});return{schemaVersion:ir,bookId:t,hardMode:!1,cameraMode:"gentle_pan",lastSquadIds:i.slice(0,3),unlockedTrinkets:[],compendium:n}}function Ms(i,e="ashmere"){return rr(nd,i,e)}function rd(i,e="ashmere"){return rr([Wt],i,e)}const sd=7,ad=[Wt,"ashmere:wyrmling"],Nn="tallymans-chalk-mark";function od(i){const e=rr(ad,i,"book2");for(const t of e.compendium)t.level=sd,t.hp=yn(t,i);return hn(e,Nn),Sn(e,Wt,Nn),e}const Cr=13,ld=[Wt,"ashmere:nessa-kestrel","ashmere:wyrmling","book2:wren-ashby","book2:gilt-hare"],Ir="solstice-bell-charm";function Ro(i){const e=rr(ld,i,"book3");for(const t of e.compendium)t.level=Cr,t.hp=yn(t,i);return e.lastSquadIds=[Wt,"ashmere:nessa-kestrel","ashmere:wyrmling"],hn(e,Nn),hn(e,Ir),Sn(e,Wt,Nn),Sn(e,"ashmere:nessa-kestrel",Ir),e}const cd=19,dd=[Wt,"ashmere:nessa-kestrel","ashmere:wyrmling","book2:wren-ashby","book3:seren-frostbell","book2:gilt-hare","book3:clockwork-songbird"],Co="wardens-sounding-line";function ud(i){const e=rr(dd,i,"book4");for(const t of e.compendium)t.level=cd,t.hp=yn(t,i);return e.lastSquadIds=[Wt,"ashmere:nessa-kestrel","ashmere:wyrmling"],hn(e,Nn),hn(e,Ir),hn(e,Co),Sn(e,Wt,Co),Sn(e,"ashmere:nessa-kestrel",Nn),e}const hd=25,fd=[Wt,"ashmere:nessa-kestrel","ashmere:wyrmling","book2:wren-ashby","book3:seren-frostbell","book4:pell-halyard","book2:gilt-hare","book3:clockwork-songbird","book4:brass-gull"],Io="collectors-ink-seal";function pd(i){const e=rr(fd,i,"book5");for(const t of e.compendium)t.level=hd,t.hp=yn(t,i);return e.lastSquadIds=[Wt,"ashmere:nessa-kestrel","ashmere:wyrmling"],hn(e,Nn),hn(e,Io),Sn(e,Wt,Io),Sn(e,"ashmere:nessa-kestrel",Nn),e}function md(i,e){i.bookId="book3",Array.isArray(i.compendium)||(i.compendium=[]);const t=[Wt,"ashmere:nessa-kestrel","book2:wren-ashby"];for(const n of t)i.compendium.some(r=>r.unitId===n)||Po(i,n,e,{minLevel:Cr});for(const n of i.compendium)n.level<Cr&&(n.level=Cr),n.hp=yn(n,e);return hn(i,Ir),i}function Pr(i,e,t="ashmere"){if(!i||typeof i!="object")return Ms(e,t);const n=i;if(!Array.isArray(n.compendium)||n.compendium.length===0){const r=Ms(e,typeof n.bookId=="string"?n.bookId:t);return typeof n.hardMode=="boolean"&&(r.hardMode=n.hardMode),(n.cameraMode==="gentle_pan"||n.cameraMode==="static")&&(r.cameraMode=n.cameraMode),r}return n.schemaVersion=ir,n.bookId=typeof n.bookId=="string"&&n.bookId.length>0?n.bookId:t,n.hardMode=!!n.hardMode,n.cameraMode=n.cameraMode==="static"?"static":"gentle_pan",n.lastSquadIds=Array.isArray(n.lastSquadIds)?n.lastSquadIds.filter(r=>typeof r=="string"):n.compendium.slice(0,3).map(r=>r.unitId),n.unlockedTrinkets=Array.isArray(n.unlockedTrinkets)?n.unlockedTrinkets.filter(r=>typeof r=="string"):[],n}function yn(i,e){const t=id(i.unitId,e),n=xn(i.level),r=Math.max(i.rank??1,Ao(n));return Mi(t.baseStats,n,r,t.hpMultiplier).maxHp}function gd(i,e){if(!(!i||!Array.isArray(i.compendium)))for(const t of i.compendium)t.hp=yn(t,e)}function _d(i){if(!i||!Array.isArray(i.compendium)||i.compendium.length===0)return 1;const e=i.compendium.map(n=>Math.max(1,Math.floor(n.level||1))).sort((n,r)=>n-r),t=Math.floor(e.length/2);return e.length%2===1?e[t]:Math.floor((e[t-1]+e[t])/2)}function Po(i,e,t,n){if(!i||!e||(Array.isArray(i.compendium)||(i.compendium=[]),i.compendium.some(c=>c.unitId===e)))return!1;const r=(t==null?void 0:t.getLevelCap())??en,s=(n==null?void 0:n.minLevel)??1,a=n!=null&&n.scaleToMedian?Math.max(s,_d(i)-1):s,o=xn(a,r),l={unitId:e,level:o,xp:0,hp:0,rank:1};return l.hp=yn(l,t),i.compendium.push(l),Array.isArray(i.lastSquadIds)||(i.lastSquadIds=[]),i.lastSquadIds.length<3&&!i.lastSquadIds.includes(e)&&i.lastSquadIds.push(e),!0}function Es(i,e,t){const n=t.book.units[i];return n?!n.abilityPool||n.abilityPool.length===0?[...n.abilities]:n.abilityPool.filter(r=>r.unlockLevel<=e).map(r=>r.id):[]}function Lo(i,e){const t=e.getUnit(i.unitId),n=new Set(Es(i.unitId,i.level,e));return i.loadout&&i.loadout.length===3&&i.loadout.every(r=>n.has(r))&&new Set(i.loadout).size===3?[i.loadout[0],i.loadout[1],i.loadout[2]]:[...t.abilities]}function Do(i,e){return i.includes(e)?null:[i[1],i[2],e]}function ws(i,e,t,n){const r=i.compendium.find(a=>a.unitId===e);if(!r)return!1;const s=new Set(Es(e,r.level,n));return t.length!==3||new Set(t).size!==3||!t.every(a=>s.has(a))?!1:(r.loadout=[t[0],t[1],t[2]],!0)}function bd(i,e,t,n){const r=i.compendium.find(a=>a.unitId===e);if(!r)return!1;const s=Do(Lo(r,n),t);return s?ws(i,e,s,n):!1}function hn(i,e){return!i||!e||(Array.isArray(i.unlockedTrinkets)||(i.unlockedTrinkets=[]),i.unlockedTrinkets.includes(e))?!1:(i.unlockedTrinkets.push(e),!0)}function Sn(i,e,t){const n=i.compendium.find(s=>s.unitId===e);if(!n)return{};if(!t)return n.trinketId=null,{};let r;for(const s of i.compendium)s.unitId!==e&&s.trinketId===t&&(s.trinketId=null,r=s.unitId);return n.trinketId=t,{movedFromUnitId:r}}function vd(i){if(!i||!i.hardMode||!Array.isArray(i.compendium))return 0;let e=0;for(const t of i.compendium)Math.floor(t.hp||0)<=0&&(e+=1);return e}function Uo(i,e,t){const n=!!(t&&t.book.units[i.unitId]),r=n&&t?t.getUnit(i.unitId):null,s=r??id(i.unitId,t),a=(t==null?void 0:t.getLevelCap())??en,o=xn(i.level,a),l=Math.max(i.rank??1,Ao(o)),c=Mi(s.baseStats,o,l,s.hpMultiplier??1),h=e?Math.max(0,Math.min(c.maxHp,Math.floor(i.hp))):c.maxHp;return{unitId:r?r.id:i.unitId,name:s.name,family:s.family,familyDisplayName:t?t.getFamilyDisplayName(s.family):Ss[s.family],level:o,xp:Math.max(0,Math.floor(i.xp||0)),xpNext:Ar(o,a),maxHp:c.maxHp,hp:h,power:c.power,speed:c.speed,rank:l,masteryRank:Tr(o),downed:!!(e&&h<=0),sprite:r==null?void 0:r.sprite,loadout:n&&t?Lo(i,t):i.loadout,unlockedAbilities:n&&t?Es(i.unitId,o,t):void 0,trinketId:i.trinketId??null}}function xd(i,e){return!i||!Array.isArray(i.compendium)?[]:i.compendium.map(t=>{const n=Uo(t,!!i.hardMode,e);return{unitId:n.unitId,name:n.name,family:n.familyDisplayName,level:n.level,xp:n.xp,xpNext:n.xpNext,hp:n.hp,maxHp:n.maxHp,downed:n.downed,loadout:n.loadout,unlockedAbilities:n.unlockedAbilities,trinketId:n.trinketId}})}function yd(i,e){if(!i.hardMode||i.compendium.filter(r=>e.book.units[r.unitId]?r.hp>0:!1).length>0)return!1;const n=[];for(const r of i.lastSquadIds)n.length<3&&i.compendium.some(s=>s.unitId===r)&&!n.includes(r)&&n.push(r);for(const r of i.compendium){if(n.length>=3)break;n.includes(r.unitId)||n.push(r.unitId)}for(const r of i.compendium)n.includes(r.unitId)&&(r.hp=1);return n.length>0&&(i.lastSquadIds=[...n]),n.length>0}function Sd(i,e){const t=[];for(const n of i.compendium){if(!e.book.units[n.unitId])continue;const r=Uo(n,!!i.hardMode,e);t.push({unitId:r.unitId,name:r.name,family:r.family,level:r.level,xp:r.xp,maxHp:r.maxHp,hp:r.hp,power:r.power,speed:r.speed,rank:r.rank,sprite:r.sprite,loadout:r.loadout,unlockedAbilities:r.unlockedAbilities,trinketId:r.trinketId})}return t}function Md(i,e,t){const n=new Map(i.compendium.map(s=>[s.unitId,s])),r=[];for(const s of e.slice(0,3)){const a=n.get(s);if(!a||!t.book.units[s])continue;const o=Uo(a,!!i.hardMode,t);r.push({unitId:o.unitId,level:o.level,xp:o.xp,hp:o.hp,rank:o.rank,loadout:o.loadout,trinketId:o.trinketId})}return r}function ko(i,e,t,n){const r=new Map(i.compendium.map(a=>[a.unitId,a])),s=new Map(t.map(a=>[a.unitId,a]));i.lastSquadIds=e.player.units.map(a=>a.unitId);for(const a of e.player.units){const o=r.get(a.unitId);if(!o)continue;if(e.winner==="player"){const c=s.get(a.unitId);c&&(o.level=c.newLevel,o.xp=c.newXp)}const l=yn(o,n);i.hardMode?o.hp=Math.max(0,Math.min(l,Math.floor(a.hp))):o.hp=l}}function jg(i){if(typeof Buffer<"u")return Buffer.from(i,"utf8").toString("base64").replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/g,"");const e=new TextEncoder().encode(i);let t="";for(let n=0;n<e.length;n++)t+=String.fromCharCode(e[n]);return btoa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/g,"")}function Kg(i){const e=i.replace(/-/g,"+").replace(/_/g,"/")+"=".repeat((4-i.length%4)%4);if(typeof Buffer<"u")return Buffer.from(e,"base64").toString("utf8");const t=atob(e),n=new Uint8Array(t.length);for(let r=0;r<t.length;r++)n[r]=t.charCodeAt(r);return new TextDecoder().decode(n)}function Ed(i){const e=No(i),t=JSON.stringify(e);return`${Rr}${jg(t)}`}function wd(i){if(typeof i!="string")throw new Error("Campaign code must be a string.");const e=i.trim();if(!e.startsWith(Rr))throw new Error(`Invalid campaign code: expected "${Rr}" prefix.`);const t=e.slice(Rr.length);if(!t)throw new Error("Invalid campaign code: empty payload.");let n;try{const r=Kg(t);n=JSON.parse(r)}catch{throw new Error("Invalid campaign code: could not decode JSON payload.")}return No(n)}function No(i){if(!i||typeof i!="object"||Array.isArray(i))throw new Error("Invalid campaign data: expected an object.");const e=i;if(e.schemaVersion!==ir)throw new Error(`Unsupported campaign schemaVersion: expected ${ir}, got ${String(e.schemaVersion)}.`);if(typeof e.bookId!="string"||e.bookId.trim().length===0)throw new Error("Invalid campaign data: bookId must be a non-empty string.");if(typeof e.hardMode!="boolean")throw new Error("Invalid campaign data: hardMode must be a boolean.");const t=e.cameraMode==="static"||e.cameraMode==="gentle_pan"?e.cameraMode:(()=>{throw new Error('Invalid campaign data: cameraMode must be "gentle_pan" or "static".')})();if(!Array.isArray(e.lastSquadIds)||!e.lastSquadIds.every(a=>typeof a=="string"))throw new Error("Invalid campaign data: lastSquadIds must be an array of strings.");if(!Array.isArray(e.compendium)||e.compendium.length===0)throw new Error("Invalid campaign data: compendium must be a non-empty array.");const n=new Set,r=e.compendium.map((a,o)=>{if(!a||typeof a!="object"||Array.isArray(a))throw new Error(`Invalid campaign data: compendium[${o}] must be an object.`);const l=a;if(typeof l.unitId!="string"||l.unitId.trim().length===0)throw new Error(`Invalid campaign data: compendium[${o}].unitId must be a non-empty string.`);if(n.has(l.unitId))throw new Error(`Invalid campaign data: duplicate unitId "${l.unitId}".`);if(n.add(l.unitId),typeof l.level!="number"||!Number.isInteger(l.level)||l.level<Si||l.level>en)throw new Error(`Invalid campaign data: compendium[${o}].level must be an integer between ${Si} and ${en}.`);if(typeof l.xp!="number"||!Number.isFinite(l.xp)||l.xp<0)throw new Error(`Invalid campaign data: compendium[${o}].xp must be a non-negative number.`);if(typeof l.hp!="number"||!Number.isFinite(l.hp)||l.hp<0)throw new Error(`Invalid campaign data: compendium[${o}].hp must be a non-negative number.`);if(l.rank!==void 0&&(typeof l.rank!="number"||!Number.isFinite(l.rank)||l.rank<=0))throw new Error(`Invalid campaign data: compendium[${o}].rank must be a positive number.`);const c={unitId:l.unitId,level:l.level,xp:Math.floor(l.xp),hp:Math.floor(l.hp),rank:l.rank??1};return Array.isArray(l.loadout)&&l.loadout.length===3&&l.loadout.every(h=>typeof h=="string")&&(c.loadout=[l.loadout[0],l.loadout[1],l.loadout[2]]),typeof l.trinketId=="string"&&l.trinketId.trim().length>0?c.trinketId=l.trinketId.trim():l.trinketId===null&&(c.trinketId=null),c}),s=Array.isArray(e.unlockedTrinkets)&&e.unlockedTrinkets.every(a=>typeof a=="string")?[...e.unlockedTrinkets]:[];return{schemaVersion:ir,bookId:e.bookId.trim(),hardMode:e.hardMode,cameraMode:t,lastSquadIds:[...e.lastSquadIds],unlockedTrinkets:s,compendium:r}}function Td(i){let e=i>>>0;function t(){e=e+1831565813>>>0;let o=Math.imul(e^e>>>15,1|e);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296}function n(o,l){if(l<=o)return o;const c=l-o+1;return o+Math.floor(t()*c)}function r(o){return o<=0?!1:o>=100?!0:t()*100<o}function s(o){if(o.length===0)throw new Error("Cannot pick from an empty array.");return o[Math.floor(t()*o.length)]}function a(){return e}return{next:t,int:n,chance:r,pick:s,getState:a}}const Ad=1.5,Rd=2/3,Cd=1,Fo={humanoid:{strongAgainst:"dragonkin",weakAgainst:"beast"},dragonkin:{strongAgainst:"magic",weakAgainst:"undead"},flying:{strongAgainst:"aquatic",weakAgainst:"dragonkin"},undead:{strongAgainst:"humanoid",weakAgainst:"aquatic"},critter:{strongAgainst:"undead",weakAgainst:"humanoid"},magic:{strongAgainst:"flying",weakAgainst:"mechanical"},elemental:{strongAgainst:"mechanical",weakAgainst:"critter"},beast:{strongAgainst:"critter",weakAgainst:"flying"},aquatic:{strongAgainst:"elemental",weakAgainst:"magic"},mechanical:{strongAgainst:"beast",weakAgainst:"elemental"},brass_automaton:{strongAgainst:"beast",weakAgainst:"elemental"},harvest_born:{strongAgainst:"mechanical",weakAgainst:"critter"},hollowed_year:{strongAgainst:"magic",weakAgainst:"dragonkin"},court_clockwork:{strongAgainst:"beast",weakAgainst:"elemental"},glass_frozen:{strongAgainst:"mechanical",weakAgainst:"dragonkin"},unnamed_echo:{strongAgainst:"humanoid",weakAgainst:"magic"},drag_wrought:{strongAgainst:"flying",weakAgainst:"mechanical"},wind_born:{strongAgainst:"humanoid",weakAgainst:"dragonkin"},sky_beast:{strongAgainst:"wind_born",weakAgainst:"brass_automaton"},assessor_clerk:{strongAgainst:"humanoid",weakAgainst:"critter"},ledger_construct:{strongAgainst:"beast",weakAgainst:"elemental"},chalk_echo:{strongAgainst:"magic",weakAgainst:"aquatic"}};function Bt(i,e){const t=Fo[i];return t.strongAgainst===e?"strong":t.weakAgainst===e?"weak":"neutral"}function Lr(i,e){const t=Bt(i,e);return t==="strong"?Ad:t==="weak"?Rd:Cd}const Ts={humanoid:"#d4a65a",mechanical:"#c7853a",undead:"#7eb89a",magic:"#a478e8",aquatic:"#4ca8c9",elemental:"#e86a3a",beast:"#c45a4a",critter:"#96a868",flying:"#88c2d8",dragonkin:"#d95b7a",brass_automaton:"#b8860b",harvest_born:"#cbb26a",hollowed_year:"#9aa3b5",court_clockwork:"#c8b27c",glass_frozen:"#8fd4ec",unnamed_echo:"#b8c4d4",drag_wrought:"#3f5f6e",wind_born:"#bfe3f0",sky_beast:"#e8d9b0",assessor_clerk:"#8a8f96",ledger_construct:"#5b5148",chalk_echo:"#d8d6cf"},Id={humanoid_recovery:"Recovery",dragonkin_execution:"Execution",flying_swiftness:"Swiftness",undead_damned:"Damned!",critter_elusive:"Elusive",magic_spellshield:"Spellshield",elemental_weatherproof:"Weatherproof",beast_enrage:"Enrage",aquatic_purity:"Purity",mechanical_failsafe:"Fail-Safe!",brass_automaton_wound_spring:"Wound-Spring",harvest_born_reseeding:"Reseeding",hollowed_year_borrowed_time:"Borrowed Time",court_clockwork_chime_wound:"Chime-Wound",glass_frozen_brittle_shell:"Brittle-Shell",unnamed_echo_borrowed_name:"Borrowed Name",drag_wrought_undertow:"Undertow",wind_born_gust_shell:"Gust-Shell",sky_beast_thermal_pack:"Thermal-Pack",assessor_clerk_lead_stamped:"Lead-Stamped",ledger_construct_iron_bound:"Iron-Bound",chalk_echo_smudge:"Smudge",rears_back:"Rears Back"};function Bo(i){return Id[i]?Id[i]:i.split("_").map(e=>e?e[0].toUpperCase()+e.slice(1):"").join(" ")}function ii(i,e){return i.statuses.some(t=>t.id===e)}function Oo(i){return Math.round(5+2.5*i)}function Pd(i){return i.effects.some(e=>e.kind==="damage"||e.kind==="multiHit"||e.kind==="ramp"||e.kind==="conditionalBonus"||e.kind==="dot"||e.kind==="delayedHit"||e.kind==="applyStatus"&&e.target==="enemy")}function As(i){return i.effects.some(e=>e.kind==="damage"||e.kind==="multiHit"||e.kind==="ramp"||e.kind==="conditionalBonus"||e.kind==="delayedHit"||e.kind==="dot")}function Ho(i,e){const t=e.core.abilities.field_draught,n=t==null?void 0:t.effects.find(s=>s.kind==="heal"),r=(n==null?void 0:n.healPct)??.35;return Math.max(1,Math.round(i.maxHp*r))}function zo(i){var k,z,K;const{state:e,attacker:t,defender:n,family:r,base:s,pack:a}=i,o=Bt(r,n.family),l=Lr(r,n.family);let c=s*(1+t.power/20)*l;const h=t.family==="beast"&&t.hp<t.maxHp*.5;h&&(c*=1.25);const u=t.family==="dragonkin"&&t.dragonkinBuffActive;u&&(c*=1.5);const d=t.family==="brass_automaton"&&t.hp<t.maxHp*.5;d&&(c*=1.25);const f=t.family==="court_clockwork"&&t.hp<t.maxHp*.5;f&&(c*=1.2);const g=t.family==="glass_frozen"&&t.hp<t.maxHp*.5;g&&(c*=1.15);const _=ii(n,"marked");_&&(c*=1.15);for(const J of t.statuses){const Y=(k=a.core.statuses[J.id])==null?void 0:k.damageDealtMult;Y&&(c*=Y)}const m=ii(t,"dragons_sign");m&&(c*=1.2),t.family==="sky_beast"&&e.weather&&e.weather.id!=="becalm"&&(c*=1.2);const p=n.statuses.some(J=>{var Y;return(Y=a.core.statuses[J.id])==null?void 0:Y.ignoresWeather});if(e.weather&&!p){const J=a.core.weathers[e.weather.id],Y=(z=J==null?void 0:J.familyDamageBonus)==null?void 0:z[r];Y&&(c*=1+Y)}const S=n.statuses.some(J=>{var W;const Y=(W=a.core.statuses[J.id])==null?void 0:W.kind;return Y==="debuff"||Y==="dot"})||!!(e.weather&&n.family!=="elemental"&&((K=a.core.weathers[e.weather.id])!=null&&K.countsAsStatus)),x=t.trinketId==="archive-reading-lens"&&S;x&&(c*=1.2);const v=t.trinketId==="sluice-bell-clapper"&&!!e.weather;v&&(c*=1.15);const T=t.trinketId==="silt-wyrm-scale"&&(n.isBoss||n.family==="dragonkin"||n.family==="undead");T&&(c*=1.15);const A=t.trinketId==="tallymans-chalk-mark"&&S;A&&(c*=1.1);const R=t.trinketId==="tithe-scale-coin"&&(ii(n,"marked")||ii(n,"snared"));R&&(c*=1.2);const U=t.family==="unnamed_echo"&&S;U&&(c*=1.2);const E=t.trinketId==="poachers-twine"&&n.hp<=n.maxHp*.5;E&&(c*=1.2),t.family==="chalk_echo"&&S&&(c*=1.15);const M=t.statuses.some(J=>{var W;const Y=(W=a.core.statuses[J.id])==null?void 0:W.kind;return Y==="debuff"||Y==="dot"});n.family==="assessor_clerk"&&M&&(c*=.85),n.family==="ledger_construct"&&(c*=.85),t.trinketId==="collectors-ink-seal"&&(n.family==="assessor_clerk"||n.family==="ledger_construct"||n.family==="chalk_echo")&&(c*=1.15);const L=t.trinketId==="solstice-bell-charm"&&(n.family==="glass_frozen"||n.family==="court_clockwork"||n.family==="unnamed_echo");return L&&(c*=1.15),t.trinketId==="wardens-sounding-line"&&(ii(n,"rooted")||ii(n,"stunned"))&&(c*=1.15),t.trinketId==="assayers-plumb"&&n.statuses.some(J=>{var Y;return((Y=a.core.statuses[J.id])==null?void 0:Y.kind)==="buff"})&&(c*=1.2),t.trinketId==="admiralty-pass-token"&&n.isBoss&&(c*=1.15),{rawAmount:c,effectiveness:o,typeMult:l,beastEnrageTriggered:h,dragonkinExecTriggered:u,woundSpringTriggered:d,chimeWoundTriggered:f,brittleShellAttackTriggered:g,borrowedNameTriggered:U,markedBonusTriggered:_,dragonsSignTriggered:m,archiveLensTriggered:x,sluiceClapperTriggered:v,wyrmScaleTriggered:T,chalkMarkTriggered:A,titheScaleCoinTriggered:R,poachersTwineTriggered:E,solsticeBellCharmTriggered:L}}function Go(i){var p;const{state:e,defender:t,effectiveness:n,sourceKind:r}=i;let s=i.rawAmount;const a=r==="dot"&&t.family==="aquatic";a&&(s*=.5);const o=ii(t,"howl_amp");o&&(s*=2);const l=ii(t,"braced");l&&(s*=.5);const c=r==="ability"&&t.family==="glass_frozen"&&t.hp>=t.maxHp*.5;c&&(s*=.85);const h=r==="ability"&&t.trinketId==="urn-keepers-band"&&t.hp*2<=t.maxHp;h&&(s*=.8);const u=t.isBoss&&t.bossDamageReduction>0;u&&(s*=1-t.bossDamageReduction);const d=((p=e.weather)==null?void 0:p.id)==="sandstorm";if(d){const S=Oo(t.level);s=Math.max(0,s-S)}let f=Math.round(s),g=s,_=!1;const m=Math.floor(t.maxHp*.35);return t.family==="magic"&&f>0&&f>m&&(f=m,g=m,_=!0),{amount:f,unroundedAmount:g,effectiveness:n,amplifiedByHowl:o,reducedByBraced:l,reducedByBoss:u,reducedBySandstorm:d,cappedByMagic:_,magicCapAmount:m,aquaticPurityTriggered:a,urnBandTriggered:h,brittleShellDefenseTriggered:c}}function Ld(i){const e=zo(i),t=Go({state:i.state,defender:i.defender,rawAmount:e.rawAmount,effectiveness:e.effectiveness,sourceKind:"ability"});return{...e,...t}}function Ei(i){return i==="player"?"enemy":"player"}function Yt(i,e){return e==="player"?i.player:i.enemy}function mt(i,e){const t=Yt(i,e);return t.units[t.activeIndex]}function We(i){return i.hp>0}function ri(i,e){return i.statuses.some(t=>t.id===e)}function Vo(i,e){return i.statuses.some(t=>{const n=e.core.statuses[t.id];return!!(n!=null&&n.preventsAbilities)})}function Wo(i,e,t,n){if(ri(e,t))return!0;if(!i.weather||e.family==="elemental")return!1;const r=n.core.weathers[i.weather.id];return(r==null?void 0:r.countsAsStatus)===t}function sr(i,e,t){var r;let n=i.family==="flying"&&i.hp>i.maxHp*.5?Math.round(i.speed*1.5):i.speed;if(i.trinketId==="tarnished-tally-pin"&&(e===1||e!==void 0&&e===i.tallyPinBoostRound)&&(n+=2),t)for(const s of i.statuses){const a=(r=t.core.statuses[s.id])==null?void 0:r.speedMult;a&&(n=Math.round(n*a))}return n}function Zg(i){return Oo(i)}function $o(i,e,t,n,r){var l,c,h;if(t.ignoresAccuracyMods)return Math.max(0,Math.min(100,t.accuracy));for(const u of t.effects)if(u.kind==="conditionalBonus"&&u.requires.weather&&((l=i.weather)==null?void 0:l.id)===u.requires.weather)return 100;let s=t.accuracy;const a=e.statuses.some(u=>{var d;return(d=n.core.statuses[u.id])==null?void 0:d.ignoresWeather});if(i.weather&&e.family!=="elemental"&&!a){const u=n.core.weathers[i.weather.id];u!=null&&u.accuracyMod&&(s+=Math.round(u.accuracyMod*100))}for(const u of e.statuses){const d=(c=n.core.statuses[u.id])==null?void 0:c.accuracyMod;d&&(s+=Math.round(d*100))}const o=!!(r&&r.statuses.some(u=>{var d;return(d=n.core.statuses[u.id])==null?void 0:d.roots}));if(r&&!o)for(const u of r.statuses){const d=(h=n.core.statuses[u.id])==null?void 0:h.evasionMod;d&&(s-=Math.round(d*100))}return Math.max(0,Math.min(100,s))}function Xo(i,e){return e===void 0||i.hp<i.maxHp*(e/100)}function Dr(i,e){const t=Yt(i,e),n=[],r=t.units[t.activeIndex];if(r&&We(r)&&r.statuses.some(s=>s.id==="rooted"))return n;for(let s=0;s<t.units.length;s++)s!==t.activeIndex&&We(t.units[s])&&n.push(s);return n}function tn(i,e,t){const n=mt(i,e),r=Dr(i,e),s=We(n)&&Vo(n,t),a=[!1,!1,!1];if(We(n)&&!s)for(let u=0;u<3;u++)a[u]=n.cooldowns[u]<=0;const o=We(n)&&!s&&n.healCooldown<=0,l=a[0]||a[1]||a[2]||o,c=s&&r.length===0,h=s&&r.length>0||!s&&!l||!!n.holdsStill||(n.restTurns??0)>0;return{canUseAbility:a,canHeal:o,legalSwapIndices:r,canPass:h,isStunned:s,autoSkip:c}}function qo(i,e,t,n,r){var u;const s=Bt(n.family,t.family),a=$o(i,e,n,r,t);let o=0,l=1,c=!1;for(const d of n.effects)if(d.kind==="damage")o+=d.base;else if(d.kind==="multiHit")o+=d.base,l=(d.minHits+d.maxHits)/2;else if(d.kind==="ramp"){const f=e.lastRampAbilityId===n.id?Math.min(d.maxStacks-1,e.rampStacks):0;o+=d.base+f*d.stepBase}else if(d.kind==="conditionalBonus"){const f=!d.requires.weather||((u=i.weather)==null?void 0:u.id)===d.requires.weather,g=!d.requires.targetStatus||Wo(i,t,d.requires.targetStatus,r),_=Xo(e,d.requires.selfHpBelowPct);c=f&&g&&_,o+=c?d.base+d.bonusBase:d.base}if(o<=0)return{estimatedDamage:0,effectiveness:s,accuracy:a,conditionMet:c};const h=Ld({state:i,attacker:e,defender:t,family:n.family,base:o,pack:r});return{estimatedDamage:Math.round(h.unroundedAmount*l),effectiveness:h.effectiveness,accuracy:a,conditionMet:c}}function Dd(i,e){for(let t=0;t<3;t++)if(i.abilities[t]===e)return t;return null}function Ud(i,e,t){const n=mt(i,e);if(n.pendingTelegraph)return{type:"SCRIPT_ABILITY",abilityId:n.pendingTelegraph.abilityId};const r=n.aiProfile??i.aiProfile;if(n.holdsStill||(n.restTurns??0)>0)return{type:"PASS"};if(r==="scripted"){const s=Jg(i,e,n,t);return s||Yo(i,e,t)}return r==="tactical"?Yo(i,e,t):kd(i,e,t)}function kd(i,e,t){const n=tn(i,e,t),r=[];for(let s=0;s<3;s++)n.canUseAbility[s]&&r.push(s);return r.length>0?{type:"ABILITY",abilityIndex:i.rng.pick(r)}:{type:"PASS"}}function Yo(i,e,t){var h,u;const n=mt(i,e),r=mt(i,Ei(e)),s=tn(i,e,t),a=[];for(let d=0;d<3;d++){if(!s.canUseAbility[d])continue;const f=d,g=t.getAbility(n.abilities[f]),_=qo(i,n,r,g,t);let m=_.estimatedDamage*(_.accuracy/100);const p=_.estimatedDamage>=r.hp&&_.accuracy>=80;p&&(m+=120+(g.cooldown===0?15:0));for(const S of g.effects)if(S.kind==="setWeather")if(((h=i.weather)==null?void 0:h.id)===S.weatherId)m-=30;else{const x=n.abilities.some(v=>{const T=t.getAbility(v);return T.effects.some(A=>A.kind==="conditionalBonus"&&(A.requires.weather===S.weatherId||S.weatherId==="scorched_earth"&&A.requires.targetStatus==="burning")||S.weatherId==="cleansing_rain"&&T.family==="aquatic")});m+=x?45:22}else if(S.kind==="heal"||S.kind==="hot"){const x=n.hp/n.maxHp;S.kind==="hot"&&ri(n,S.statusId)?m-=20:x<.45?m+=85:x<.7?m+=25:m-=15}else if(S.kind==="dot")!p&&!ri(r,S.statusId)&&(m+=28);else if(S.kind==="delayedHit")m+=32;else if(S.kind==="deflect")i.delayedStrikes.some(v=>v.targetSide===e&&v.roundsRemaining===1)?m+=70:n.hp/n.maxHp<.35?m+=30:m+=8;else if(S.kind==="applyStatus")if(!p&&S.statusId==="stunned"){const x=r.isBoss||r.family==="critter"||((u=i.weather)==null?void 0:u.id)==="arcane_winds"||ri(r,"stun_immune");m+=x?-10:40}else!p&&S.statusId==="howl_amp"&&(m+=ri(r,"howl_amp")?-25:42);a.push({action:{type:"ABILITY",abilityIndex:f},score:m})}if(s.legalSwapIndices.length>0&&(e!=="enemy"||i.round-i.lastEnemySwapRound>=2)){const d=Yt(i,e),f=Bt(r.family,n.family);for(const g of s.legalSwapIndices){const _=d.units[g];let m=0;s.isStunned&&(m+=50),f==="strong"&&(m+=25);const p=_.abilities.some(x=>{const v=t.getAbility(x);return Bt(v.family,r.family)==="strong"}),S=Bt(r.family,_.family)==="strong";p&&!S&&(m+=35),m+=_.hp/_.maxHp*10,m>55&&a.push({action:{type:"SWAP",targetIndex:g},score:m})}}if(a.length===0)return{type:"PASS"};let l=-1/0;for(const d of a)d.score>l&&(l=d.score);const c=a.filter(d=>Math.abs(d.score-l)<.001);return i.rng.pick(c).action}function Jg(i,e,t,n){const r=t.script;if(!r||r.length===0)return null;const s=tn(i,e,n),a=Yt(i,e);for(let o=0;o<r.length;o++){const l=r[o];if(!Qg(i,t,l,o))continue;const c=e_(l,t,s,a.units,n);if(c)return l.when.once&&t.firedScriptRules.push(o),c}return null}function Qg(i,e,t,n){var s,a;const{when:r}=t;if(r.once&&e.firedScriptRules.includes(n)||r.turn!==void 0&&i.round!==r.turn)return!1;if(r.turnMod!==void 0){const o=r.remainder??0;if(i.round%r.turnMod!==o)return!1}return!(r.hpBelowPct!==void 0&&e.hp/e.maxHp*100>=r.hpBelowPct||r.weather!==void 0&&((s=i.weather)==null?void 0:s.id)!==r.weather||r.weatherNot!==void 0&&((a=i.weather)==null?void 0:a.id)===r.weatherNot||r.roundsActiveAtLeast!==void 0&&i.round-(e.enteredRound??0)<r.roundsActiveAtLeast)}function e_(i,e,t,n,r){if(i.action.type==="PASS")return{type:"PASS"};if(i.action.type==="TELEGRAPH"){if(t.isStunned)return null;const s=r.core.abilities[i.action.abilityId];return s?{type:"TELEGRAPH",abilityId:i.action.abilityId,label:i.action.label??s.name}:null}if(i.action.type==="SWAP"){const s=i.action.targetIndex;return s!==void 0?t.legalSwapIndices.includes(s)&&We(n[s])?{type:"SWAP",targetIndex:s}:null:t.legalSwapIndices.length>0?{type:"SWAP",targetIndex:t.legalSwapIndices[0]}:null}if(i.action.type==="ABILITY"){const s=Dd(e,i.action.abilityId);return s!==null?t.canUseAbility[s]?{type:"ABILITY",abilityIndex:s}:null:!t.isStunned&&r.core.abilities[i.action.abilityId]?{type:"SCRIPT_ABILITY",abilityId:i.action.abilityId}:null}return null}function Nd(i,e,t){const n=Dr(i,e);if(n.length===0)throw new Error(`No living reserves available for ${e} forced swap.`);if(n.length===1)return n[0];const r=Yt(i,e),s=mt(i,Ei(e));let a=n[0],o=-1/0;for(const l of n){const c=r.units[l];let h=c.hp/c.maxHp*10;c.abilities.some(u=>{const d=t.getAbility(u);return Bt(d.family,s.family)==="strong"})&&(h+=30),Bt(s.family,c.family)==="strong"&&(h-=20),h>o&&(o=h,a=l)}return a}let Fd=0;const Bd=.1;function Od(i,e){const t=i.getEncounter(e.encounterId);if(e.playerSquad.length===0)throw new Error("Cannot start a battle with an empty player squad.");const n=(e.seed??2654435769)>>>0,r=Td(n),s=i.getLevelCap(),a=e.playerSquad.slice(0,3).map((T,A)=>{const R=i.getUnit(T.unitId),U=xn(T.level,s),E=T.rank??1,M=Mi(R.baseStats,U,E,R.hpMultiplier??1),L=T.hp!==void 0?Math.max(0,Math.min(M.maxHp,Math.floor(T.hp))):M.maxHp,k=T.loadout&&T.loadout.length===3?[T.loadout[0],T.loadout[1],T.loadout[2]]:[...R.abilities];return{slotId:`player:${A}`,side:"player",teamIndex:A,unitId:R.id,name:R.name,family:R.family,level:U,xp:Math.max(0,Math.floor(T.xp??0)),rank:E,hpMultiplier:R.hpMultiplier??1,baseStats:{...R.baseStats},maxHp:M.maxHp,hp:L,power:M.power,speed:M.speed,abilities:k,cooldowns:[0,0,0],healCooldown:0,statuses:[],isBoss:!1,bossDamageReduction:0,invulnerable:!1,isObjectiveTarget:!1,phases:void 0,triggeredPhaseIds:[],pendingTelegraph:null,firedScriptRules:[],trinketId:T.trinketId??null,usedTrinketEndure:!1,tallyPinBoostRound:0,usedMechanicalRevive:!1,usedUndeadPassive:!1,usedHarvestBornReseeding:!1,gustShellRound:-1,dealtDamageThisRound:!1,actedThisRound:!1,dragonkinBuffPending:!1,dragonkinBuffActive:!1,lastRampAbilityId:null,rampStacks:0,sprite:R.sprite,scale:R.scale}}),o=!!e.weathered;if(o)for(const T of a)T.hp>0&&(T.hp=Math.max(1,T.hp-Math.round(T.maxHp*Bd)));if(a.findIndex(T=>T.hp>0)===-1)for(const T of a)T.hp=1;const c=Math.max(0,a.findIndex(T=>T.hp>0)),h=!!t.isBoss,u=h?t.bossDamageReduction??.5:0,d=Math.max(1,Math.round(a.reduce((T,A)=>T+A.level,0)/a.length)),g=a.length<3?h?.85:.75:1,_=typeof e.startHpPct=="number"&&Number.isFinite(e.startHpPct)?Math.max(.05,Math.min(1,e.startHpPct)):1,m=t.enemies.map((T,A)=>{const R=i.getUnit(T.unitId),U=xn(T.level,s),E=h?Math.max(1,d<U?Math.max(d,U-1):U):Math.min(U,d),M=T.rank,L=Mi(R.baseStats,E,M,R.hpMultiplier??1),k=Math.max(1,Math.round(L.maxHp*g)),z=Math.max(1,Math.round(k*_)),K=Math.max(1,Math.round(L.power*g));return{slotId:`enemy:${A}`,side:"enemy",teamIndex:A,unitId:R.id,name:R.name,family:R.family,level:E,xp:0,rank:M,hpMultiplier:R.hpMultiplier??1,baseStats:{...R.baseStats},maxHp:k,hp:z,power:K,speed:L.speed,abilities:[...R.abilities],cooldowns:[0,0,0],healCooldown:0,statuses:[],isBoss:h,bossDamageReduction:u,invulnerable:!!(T.invulnerable??R.invulnerable),isObjectiveTarget:!!(T.isObjectiveTarget??R.isObjectiveTarget),holdsStill:!!T.holdsStill,restTurns:T.restTurns??0,enteredRound:0,aiProfile:T.aiProfile,script:T.script,phases:T.phases,triggeredPhaseIds:[],pendingTelegraph:null,firedScriptRules:[],trinketId:null,usedTrinketEndure:!1,tallyPinBoostRound:0,usedMechanicalRevive:!1,usedUndeadPassive:!1,usedHarvestBornReseeding:!1,gustShellRound:-1,dealtDamageThisRound:!1,actedThisRound:!1,dragonkinBuffPending:!1,dragonkinBuffActive:!1,lastRampAbilityId:null,rampStacks:0,sprite:R.sprite,scale:R.scale}}),p=e.startWeather&&i.core.weathers[e.startWeather]?{id:e.startWeather,name:i.getWeatherDisplayName(e.startWeather),roundsRemaining:i.core.weathers[e.startWeather].duration}:null,S=typeof t.objectiveCount=="number"&&t.objectiveCount>0?Math.floor(t.objectiveCount):0,x=S>0&&typeof e.startObjectivesBroken=="number"&&Number.isFinite(e.startObjectivesBroken)?Math.max(0,Math.min(S-1,Math.floor(e.startObjectivesBroken))):0,v={encounterId:t.id,encounterTitle:t.title,arenaId:t.arenaId,aiProfile:t.aiProfile,xpReward:t.xpReward,isBoss:h,bossDamageReduction:u,bearingDuel:!!t.bearingDuel,noRetry:!!t.noRetry,enemyYielded:!1,weathered:o,objectiveCount:S,objectivesBroken:x,objectiveLabel:t.objectiveLabel??"Lines broken",seed:n,rng:r,round:1,phase:"AWAITING_ACTION",winner:null,weather:p,delayedStrikes:[],player:{side:"player",units:a,activeIndex:c},enemy:{side:"enemy",units:m,activeIndex:0},lastEnemySwapRound:-99};for(const T of m)for(const A of T.phases??[])A.objectivesBrokenAtLeast!==void 0&&A.objectivesBrokenAtLeast<=x&&T.triggeredPhaseIds.push(A.id);return v}function Hd(i,e,t,n){if(i.phase!=="AWAITING_ACTION")throw new Error(`Cannot resolve round in phase "${i.phase}".`);const r=[];for(const x of i.player.units)x.dealtDamageThisRound=!1,x.actedThisRound=!1;for(const x of i.enemy.units)x.dealtDamageThisRound=!1,x.actedThisRound=!1;const s=tn(i,"player",e);let a,o=!1;if(s.autoSkip)a={type:"PASS"},o=!0;else{if(!t)throw new Error("Player action is required when not auto-skipping.");Gd(i,"player",t,e),a=t}const l=tn(i,"enemy",e);let c,h=!1;l.autoSkip?(c={type:"PASS"},h=!0):n?(Gd(i,"enemy",n,e),c=n):c=Ud(i,"enemy",e);const{firstSide:u,speedTie:d}=t_(i,a,c,e),f=Ei(u);r.push({type:"ROUND_START",round:i.round,firstSide:u,speedTie:d});for(const x of[u,f]){const v=mt(i,x);if(We(v)&&v.trinketId==="tarnished-tally-pin"&&(i.round===1||i.round===v.tallyPinBoostRound)){const T=e.getTrinket("tarnished-tally-pin");r.push({type:"TRINKET_TRIGGERED",side:x,unitId:v.unitId,unitName:v.name,trinketId:"tarnished-tally-pin",trinketName:(T==null?void 0:T.name)??"Tarnished Tally-Pin",detail:"+2 Speed"})}}const g={player:a,enemy:c},_={player:o,enemy:h},m={player:!1,enemy:!1};for(const x of[u,f]){const v=g[x];v.type==="SWAP"&&(Rs(i,x,v.targetIndex,!1,r,e),m[x]=!0,x==="enemy"&&(i.lastEnemySwapRound=i.round))}for(const x of[u,f]){if(m[x])continue;const v=mt(i,x);if(!We(v))continue;if(v.actedThisRound=!0,(v.restTurns??0)>0){v.restTurns=(v.restTurns??0)-1,r.push({type:"PASSIVE_TRIGGERED",side:x,unitId:v.unitId,unitName:v.name,passive:"rears_back",detail:"Rears back — loses its turn"});continue}const T=g[x];if(Vo(v,e)){if(v.pendingTelegraph){const A=v.pendingTelegraph;v.pendingTelegraph=null,r.push({type:"TELEGRAPH_CANCELLED",side:x,unitId:v.unitId,unitName:v.name,abilityId:A.abilityId,label:A.label,reason:"stunned"})}T.type==="PASS"&&!_[x]?r.push({type:"TURN_PASSED",side:x,unitId:v.unitId,unitName:v.name}):r.push({type:"TURN_SKIPPED",side:x,unitId:v.unitId,unitName:v.name,reason:"stunned"});continue}if(T.type==="PASS"){r.push({type:"TURN_PASSED",side:x,unitId:v.unitId,unitName:v.name});continue}if(T.type==="TELEGRAPH"){v.pendingTelegraph={abilityId:T.abilityId,label:T.label},r.push({type:"TELEGRAPH_STARTED",side:x,unitId:v.unitId,unitName:v.name,abilityId:T.abilityId,label:T.label});continue}if(T.type==="HEAL"){n_(i,x,e,r);continue}if(T.type==="SCRIPT_ABILITY"){v.pendingTelegraph=null;const A=e.getAbility(T.abilityId);if(Wd(i,x,A,e,r),ar(i,e,r))return{events:r,phase:i.phase,winner:i.winner};continue}if(T.type==="ABILITY"&&(i_(i,x,T.abilityIndex,e,r,T.allyTargetIndex),ar(i,e,r)))return{events:r,phase:i.phase,winner:i.winner}}if(o_(i,e,r),ar(i,e,r))return{events:r,phase:i.phase,winner:i.winner};if(l_(i,u,f,e,r),ar(i,e,r))return{events:r,phase:i.phase,winner:i.winner};if(c_(i,u,f,e,r),ar(i,e,r))return{events:r,phase:i.phase,winner:i.winner};if(d_(i,u,f,e,r),u_(i,e,r),ar(i,e,r))return{events:r,phase:i.phase,winner:i.winner};const p=mt(i,"enemy");if(!We(p)){const x=Nd(i,"enemy",e);Rs(i,"enemy",x,!0,r)}const S=mt(i,"player");if(!We(S)){const x=Dr(i,"player");if(x.length===1)Rs(i,"player",x[0],!0,r);else if(x.length>1)return i.phase="AWAITING_FORCED_SWAP",r.push({type:"FORCED_SWAP_REQUIRED",side:"player",legalSwapIndices:x}),{events:r,phase:i.phase,winner:i.winner}}return i.round+=1,{events:r,phase:i.phase,winner:i.winner}}function zd(i,e){if(i.phase!=="AWAITING_FORCED_SWAP")throw new Error(`Cannot submit forced swap in phase "${i.phase}".`);if(!Dr(i,"player").includes(e))throw new Error(`Invalid forced swap target index ${e}.`);const n=[];return Rs(i,"player",e,!0,n),i.phase="AWAITING_ACTION",i.round+=1,{events:n,phase:i.phase,winner:i.winner}}function Gd(i,e,t,n){const r=tn(i,e,n);if(t.type==="ABILITY"){if(!r.canUseAbility[t.abilityIndex])throw new Error(`Illegal ABILITY action: slot ${t.abilityIndex} is not usable for ${e}.`);return}if(t.type==="SWAP"){if(!r.legalSwapIndices.includes(t.targetIndex))throw new Error(`Illegal SWAP action: target index ${t.targetIndex} is not a living reserve for ${e}.`);return}if(t.type==="HEAL"){if(!r.canHeal)throw new Error(`Illegal HEAL action: Field Draught is on cooldown or unit is stunned for ${e}.`);return}if(t.type==="TELEGRAPH"||t.type==="SCRIPT_ABILITY"){if(!n.core.abilities[t.abilityId])throw new Error(`Illegal ${t.type}: ability "${t.abilityId}" not found.`);return}if(t.type==="PASS"&&!r.canPass&&!r.autoSkip)throw new Error(`Illegal PASS action for ${e} when abilities are available.`)}function Vd(i,e,t,n){if(t.type==="SWAP")return 100;if(t.type==="HEAL"||t.type==="TELEGRAPH")return 0;if(t.type==="PASS")return-1;if(t.type==="SCRIPT_ABILITY")return n.getAbility(t.abilityId).priority;const r=mt(i,e);return n.getAbility(r.abilities[t.abilityIndex]).priority}function t_(i,e,t,n){const r=Vd(i,"player",e,n),s=Vd(i,"enemy",t,n);if(r>s)return{firstSide:"player",speedTie:!1};if(s>r)return{firstSide:"enemy",speedTie:!1};const a=sr(mt(i,"player"),i.round,n),o=sr(mt(i,"enemy"),i.round,n);return a>o?{firstSide:"player",speedTie:!1}:o>a?{firstSide:"enemy",speedTie:!1}:{firstSide:i.rng.chance(50)?"player":"enemy",speedTie:!0}}function Rs(i,e,t,n,r,s){const a=Yt(i,e),o=a.activeIndex,l=a.units[o];l.lastRampAbilityId=null,l.rampStacks=0,a.activeIndex=t;const c=a.units[t];c.enteredRound=i.round,c.tallyPinBoostRound=i.round+1,n||(c.actedThisRound=!0),r.push({type:"UNIT_SWAPPED",side:e,fromIndex:o,toIndex:t,unitId:c.unitId,unitName:c.name,forced:n}),!n&&s&&fn(c,s,r,{id:"braced",duration:1})}function n_(i,e,t,n){const r=mt(i,e),s=t.core.abilities.field_draught,a=(s==null?void 0:s.cooldown)??3;r.healCooldown=a+1,r.lastRampAbilityId=null,r.rampStacks=0,n.push({type:"ABILITY_USED",side:e,unitId:r.unitId,unitName:r.name,abilityId:(s==null?void 0:s.id)??"field_draught",abilityName:(s==null?void 0:s.name)??"Field Draught",family:(s==null?void 0:s.family)??r.family,style:(s==null?void 0:s.style)??"buff"});const o=Ho(r,t);if(Ur(i,r,o,"ability",t,n,{abilityId:(s==null?void 0:s.id)??"field_draught",healer:r}),r.trinketId==="cloister-ash-beads"){const l=jo(r,1,t,n),c=t.getTrinket("cloister-ash-beads");n.push({type:"TRINKET_TRIGGERED",side:e,unitId:r.unitId,unitName:r.name,trinketId:"cloister-ash-beads",trinketName:(c==null?void 0:c.name)??"Cloister Ash-Beads",detail:l>0?"+25% heal & cleansed 1 debuff":"+25% heal"})}}function jo(i,e,t,n){let r=0;const s=[];for(const a of i.statuses){const o=t.core.statuses[a.id];((o==null?void 0:o.kind)==="debuff"||(o==null?void 0:o.kind)==="dot")&&r<e?(r+=1,n.push({type:"STATUS_EXPIRED",side:i.side,unitId:i.unitId,unitName:i.name,statusId:a.id,statusName:(o==null?void 0:o.name)??a.id})):s.push(a)}return i.statuses=s,r}function i_(i,e,t,n,r,s){const a=mt(i,e),o=n.getAbility(a.abilities[t]);o.cooldown>0&&(a.cooldowns[t]=o.cooldown+1),Wd(i,e,o,n,r,s)}function Wd(i,e,t,n,r,s){var u;const a=mt(i,e),o=Ei(e),l=mt(i,o),c=t.effects.some(d=>d.kind==="ramp");if((!c||a.lastRampAbilityId!==t.id)&&(a.lastRampAbilityId=c?t.id:null,a.rampStacks=0),r.push({type:"ABILITY_USED",side:e,unitId:a.unitId,unitName:a.name,abilityId:t.id,abilityName:t.name,family:t.family,style:t.style}),Pd(t)&&We(l)){if($d(l,n)){r.push({type:"ATTACK_MISSED",attackerSide:e,attackerId:a.unitId,targetSide:o,targetId:l.unitId,abilityId:t.id,reason:"deflected"});return}const d=$o(i,a,t,n,l);if(!i.rng.chance(d)){r.push({type:"ATTACK_MISSED",attackerSide:e,attackerId:a.unitId,targetSide:o,targetId:l.unitId,abilityId:t.id,reason:"accuracy"});return}}for(const d of t.effects)if(d.kind==="damage"){if(!We(l))continue;Cs(i,a,l,t,d.base,n,r)}else if(d.kind==="multiHit"){if(!We(l))continue;const f=i.rng.int(d.minHits,d.maxHits);for(let g=1;g<=f&&We(l);g++)Cs(i,a,l,t,d.base,n,r,{hitIndex:g,totalHits:f})}else if(d.kind==="ramp"){if(!We(l))continue;const f=Math.min(d.maxStacks-1,a.rampStacks),g=d.base+f*d.stepBase;a.rampStacks=Math.min(d.maxStacks,a.rampStacks+1),Cs(i,a,l,t,g,n,r)}else if(d.kind==="conditionalBonus"){if(!We(l))continue;const f=!d.requires.weather||((u=i.weather)==null?void 0:u.id)===d.requires.weather,g=!d.requires.targetStatus||Wo(i,l,d.requires.targetStatus,n),_=Xo(a,d.requires.selfHpBelowPct),m=!d.requires.targetHasBuff||l.statuses.some(x=>{var v;return((v=n.core.statuses[x.id])==null?void 0:v.kind)==="buff"}),p=!d.requires.targetSlower||sr(l,i.round,n)<sr(a,i.round,n),S=f&&g&&_&&m&&p?d.base+d.bonusBase:d.base;Cs(i,a,l,t,S,n,r)}else if(d.kind==="heal"){const f=Yt(i,e),g=t.targetAlly&&s!==void 0?f.units[s]:void 0,_=g&&We(g)?g:a,m=d.healPct!==void 0?Math.max(1,Math.round(_.maxHp*d.healPct)):d.base*(1+a.power/20);Ur(i,_,m,"ability",n,r,{abilityId:t.id,healer:a})}else if(d.kind==="cleanse"){const f=Yt(i,e),g=t.targetAlly&&s!==void 0?f.units[s]:void 0,_=g&&We(g)?g:a;jo(_,d.count,n,r)}else if(d.kind==="dot"){if(!We(l))continue;let f=d.duration;if(i.weather){const g=n.core.weathers[i.weather.id];g!=null&&g.shortenHostileDotsBy&&(f=Math.max(1,f-g.shortenHostileDotsBy))}fn(l,n,r,{id:d.statusId,duration:f,base:d.base,family:t.family,sourcePower:a.power,sourceUnitId:a.unitId})}else if(d.kind==="hot"){const f=Yt(i,e),g=t.targetAlly&&s!==void 0?f.units[s]:void 0,_=g&&We(g)?g:a;if(d.hitsAllAllies){for(const m of f.units)We(m)&&fn(m,n,r,{id:d.statusId,duration:d.duration,base:d.base,healPct:d.healPct,sourcePower:a.power,sourceUnitId:a.unitId});continue}fn(_,n,r,{id:d.statusId,duration:d.duration,base:d.base,healPct:d.healPct,sourcePower:a.power,sourceUnitId:a.unitId})}else if(d.kind==="deflect")fn(a,n,r,{id:"deflecting",duration:1});else if(d.kind==="setWeather"){const f=n.getWeatherDisplayName(d.weatherId);i.weather={id:d.weatherId,name:f,roundsRemaining:d.duration},r.push({type:"WEATHER_CHANGED",weatherId:d.weatherId,weatherName:f,duration:d.duration,sourceSide:e})}else if(d.kind==="delayedHit")Fd+=1,i.delayedStrikes.push({id:`delayed:${i.round}:${Fd}`,abilityId:t.id,abilityName:t.name,family:t.family,base:d.base,sourcePower:a.power,sourceSide:e,sourceUnitId:a.unitId,targetSide:o,roundsRemaining:d.delayRounds}),r.push({type:"DELAYED_STRIKE_QUEUED",sourceSide:e,targetSide:o,abilityId:t.id,abilityName:t.name,roundsRemaining:d.delayRounds});else if(d.kind==="applyStatus"){if(d.target==="enemy"&&d.hitsAllEnemies){const g=Yt(i,o);for(const _ of g.units)We(_)&&Ps(i,_,d.statusId,d.duration,n,r);continue}if(d.target==="self"&&d.hitsAllAllies){for(const g of Yt(i,e).units)We(g)&&Ps(i,g,d.statusId,d.duration,n,r);continue}const f=d.target==="self"?a:l;if(!We(f))continue;Ps(i,f,d.statusId,d.duration,n,r)}else if(d.kind==="extendStatus"){const f=d.target==="self"?a:l;if(!We(f))continue;const g=f.statuses.find(_=>_.id===d.statusId);g&&(g.duration+=d.by)}else if(d.kind==="dispel"){if(!We(l))continue;let f=0;const g=[];for(const _ of l.statuses){const m=n.core.statuses[_.id];(m==null?void 0:m.kind)==="buff"&&f<d.count?(f+=1,r.push({type:"STATUS_EXPIRED",side:l.side,unitId:l.unitId,unitName:l.name,statusId:_.id,statusName:(m==null?void 0:m.name)??_.id})):g.push(_)}l.statuses=g}}function Cs(i,e,t,n,r,s,a,o){var u;const l=zo({state:i,attacker:e,defender:t,family:n.family,base:r,pack:s});if(l.beastEnrageTriggered&&a.push({type:"PASSIVE_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,passive:"beast_enrage",detail:"+25% damage below 50% HP"}),l.dragonkinExecTriggered&&a.push({type:"PASSIVE_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,passive:"dragonkin_execution",detail:"+50% execution damage"}),l.woundSpringTriggered&&a.push({type:"PASSIVE_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,passive:"brass_automaton_wound_spring",detail:"+25% damage below 50% HP"}),l.chimeWoundTriggered&&a.push({type:"PASSIVE_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,passive:"court_clockwork_chime_wound",detail:"+20% damage below 50% HP"}),l.brittleShellAttackTriggered&&a.push({type:"PASSIVE_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,passive:"glass_frozen_brittle_shell",detail:"+15% damage while cracked below 50% HP"}),l.borrowedNameTriggered&&a.push({type:"PASSIVE_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,passive:"unnamed_echo_borrowed_name",detail:"+20% damage vs. a debuffed target"}),l.markedBonusTriggered&&a.push({type:"PASSIVE_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,passive:"marked_prey",detail:"+15% damage vs. a Marked target"}),l.dragonsSignTriggered&&a.push({type:"PASSIVE_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,passive:"dragons_sign",detail:"+20% damage from the rallying roar"}),l.archiveLensTriggered){const d=s.getTrinket("archive-reading-lens");a.push({type:"TRINKET_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,trinketId:"archive-reading-lens",trinketName:(d==null?void 0:d.name)??"Archive Reading-Lens",detail:"+20% vs debuffed target"})}if(l.sluiceClapperTriggered){const d=s.getTrinket("sluice-bell-clapper");a.push({type:"TRINKET_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,trinketId:"sluice-bell-clapper",trinketName:(d==null?void 0:d.name)??"Sluice-Bell Clapper",detail:"+15% in active weather"})}if(l.wyrmScaleTriggered){const d=s.getTrinket("silt-wyrm-scale");a.push({type:"TRINKET_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,trinketId:"silt-wyrm-scale",trinketName:(d==null?void 0:d.name)??"Silt-Wyrm Scale",detail:"+15% vs Boss/Dragon/Undead"})}if(l.chalkMarkTriggered){const d=s.getTrinket("tallymans-chalk-mark");a.push({type:"TRINKET_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,trinketId:"tallymans-chalk-mark",trinketName:(d==null?void 0:d.name)??"Tallyman's Chalk-Mark",detail:"+10% vs debuffed target"})}if(l.titheScaleCoinTriggered){const d=s.getTrinket("tithe-scale-coin");a.push({type:"TRINKET_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,trinketId:"tithe-scale-coin",trinketName:(d==null?void 0:d.name)??"Tithe-Scale Coin",detail:"+20% vs Marked/Snared target"})}if(l.poachersTwineTriggered){const d=s.getTrinket("poachers-twine");a.push({type:"TRINKET_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,trinketId:"poachers-twine",trinketName:(d==null?void 0:d.name)??"Poacher's Twine",detail:"+20% vs a wounded target"})}if(l.solsticeBellCharmTriggered){const d=s.getTrinket("solstice-bell-charm");a.push({type:"TRINKET_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,trinketId:"solstice-bell-charm",trinketName:(d==null?void 0:d.name)??"Solstice Bell-Charm",detail:"+15% vs Court-Clockwork/Glass-Frozen/Unnamed Echo"})}const c=t.hp/t.maxHp;if(Is(i,{sourceSide:e.side,sourceId:e.unitId,target:t,rawAmount:l.rawAmount,effectiveness:l.effectiveness,sourceKind:"ability",abilityId:n.id,hitIndex:o==null?void 0:o.hitIndex,totalHits:o==null?void 0:o.totalHits,pack:s,events:a})>0){if(e.dealtDamageThisRound=!0,e.family==="drag_wrought"&&We(t)){const d=((u=i.weather)==null?void 0:u.id)==="drag_tide"?2:1;Ps(i,t,"rooted",d,s,a)&&a.push({type:"PASSIVE_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,passive:"drag_wrought_undertow",detail:"Undertow: target rooted"})}e.family==="dragonkin"&&c>=.5&&t.hp/t.maxHp<.5&&(e.dragonkinBuffPending=!0)}}function Is(i,e){const{target:t,pack:n,events:r}=e;if(t.invulnerable)return r.push({type:"PASSIVE_TRIGGERED",side:t.side,unitId:t.unitId,unitName:t.name,passive:"invulnerable",detail:"Unmoved — cannot be harmed"}),0;let s=e.rawAmount;e.sourceKind==="ability"&&r_(i,t,n)&&t.gustShellRound!==i.round&&(t.gustShellRound=i.round,s*=.5,r.push({type:"PASSIVE_TRIGGERED",side:t.side,unitId:t.unitId,unitName:t.name,passive:"wind_born_gust_shell",detail:"Gust-Shell: first hit this round halved"}));const a=Go({state:i,defender:t,rawAmount:s,effectiveness:e.effectiveness,sourceKind:e.sourceKind});if(a.aquaticPurityTriggered&&r.push({type:"PASSIVE_TRIGGERED",side:t.side,unitId:t.unitId,unitName:t.name,passive:"aquatic_purity",detail:"-50% DoT damage"}),a.cappedByMagic&&r.push({type:"PASSIVE_TRIGGERED",side:t.side,unitId:t.unitId,unitName:t.name,passive:"magic_spellshield",detail:`Damage capped at ${a.magicCapAmount} (35% Max HP)`}),a.urnBandTriggered){const l=n.getTrinket("urn-keepers-band");r.push({type:"TRINKET_TRIGGERED",side:t.side,unitId:t.unitId,unitName:t.name,trinketId:"urn-keepers-band",trinketName:(l==null?void 0:l.name)??"Urn-Keeper's Band",detail:"-20% dmg below 50% HP"})}const o=a.amount;return ri(t,"undead_immortal")?t.hp=Math.max(1,t.hp-o):t.hp=Math.max(0,t.hp-o),r.push({type:"DAMAGE",sourceSide:e.sourceSide,sourceId:e.sourceId,targetSide:t.side,targetId:t.unitId,targetName:t.name,amount:o,effectiveness:e.effectiveness,sourceKind:e.sourceKind,abilityId:e.abilityId,statusId:e.statusId,hitIndex:e.hitIndex,totalHits:e.totalHits,cappedByMagic:a.cappedByMagic||void 0,reducedByBoss:a.reducedByBoss||void 0,reducedBySandstorm:a.reducedBySandstorm||void 0,amplifiedByHowl:a.amplifiedByHowl||void 0,targetHpAfter:t.hp,targetMaxHp:t.maxHp}),t.hp<=0?a_(i,t,n,r):(s_(t,n,r),Yd(i,t,n,r)),o}function r_(i,e,t){var s;const n=e.statuses.map(a=>t.core.statuses[a.id]);return!(!(e.family==="wind_born"||n.some(a=>a==null?void 0:a.gustShell))||n.some(a=>a==null?void 0:a.stripsGustShell)||((s=i.weather)==null?void 0:s.id)==="becalm"&&!n.some(a=>a==null?void 0:a.ignoresWeatherHealing))}function $d(i,e){return i.statuses.some(t=>{var n;return(n=e.core.statuses[t.id])==null?void 0:n.avoidsAllAttacks})}const Xd=2,qd=4;function s_(i,e,t){i.family!=="hollowed_year"||i.isObjectiveTarget||i.usedBorrowedTime||!We(i)||i.hp>=i.maxHp*.5||(i.usedBorrowedTime=!0,t.push({type:"PASSIVE_TRIGGERED",side:i.side,unitId:i.unitId,unitName:i.name,passive:"hollowed_year_borrowed_time",detail:"Slips out of the present, then returns faster"}),fn(i,e,t,{id:"borrowed_time_slip",duration:Xd}),fn(i,e,t,{id:"borrowed_haste",duration:qd}))}function Yd(i,e,t,n){var s;if(!e.phases||e.phases.length===0||!We(e))return;const r=e.hp/e.maxHp*100;for(const a of e.phases)if(!e.triggeredPhaseIds.includes(a.id)){if(a.objectivesBrokenAtLeast!==void 0){if(i.objectivesBroken<a.objectivesBrokenAtLeast)continue}else if(r>a.hpBelowPct)continue;if(e.triggeredPhaseIds.push(a.id),n.push({type:"PHASE_CHANGED",side:e.side,unitId:e.unitId,unitName:e.name,phaseId:a.id,banner:a.banner,phaseBackdrop:a.backdrop,phaseSprite:a.sprite}),a.purgeDebuffs&&jo(e,99,t,n),a.ensureWeather&&((s=i.weather)==null?void 0:s.id)!==a.ensureWeather){const o=t.core.weathers[a.ensureWeather];if(o){const l=t.getWeatherDisplayName(a.ensureWeather);i.weather={id:a.ensureWeather,name:l,roundsRemaining:o.duration},n.push({type:"WEATHER_CHANGED",weatherId:a.ensureWeather,weatherName:l,duration:o.duration,sourceSide:e.side})}}a.script&&(e.script=a.script,e.firedScriptRules=[]),a.yieldsBattle&&e.side==="enemy"&&(i.enemyYielded=!0)}}function a_(i,e,t,n){if(e.family==="mechanical"&&!e.usedMechanicalRevive){e.usedMechanicalRevive=!0;const r=Math.max(1,Math.round(e.maxHp*.2));e.hp=r,n.push({type:"PASSIVE_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,passive:"mechanical_failsafe",detail:`Revived with ${r} HP (20% Max HP)`}),n.push({type:"HEAL",side:e.side,unitId:e.unitId,unitName:e.name,amount:r,sourceKind:"passive",hpAfter:e.hp,maxHp:e.maxHp});return}if(e.family==="undead"&&!e.usedUndeadPassive){e.usedUndeadPassive=!0,e.hp=1;const r=i.round+1;fn(e,t,n,{id:"undead_immortal",duration:2,expiresAfterRound:r}),n.push({type:"PASSIVE_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,passive:"undead_damned",detail:"Returns to unlife for 1 bonus round"});return}if(e.family==="harvest_born"&&!e.usedHarvestBornReseeding){e.usedHarvestBornReseeding=!0,e.hp=1,n.push({type:"PASSIVE_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,passive:"harvest_born_reseeding",detail:"Reseeds and endures at 1 HP"});return}if(e.trinketId==="breakwater-rivet"&&!e.usedTrinketEndure){e.usedTrinketEndure=!0,e.hp=1;const r=t.getTrinket("breakwater-rivet");n.push({type:"TRINKET_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,trinketId:"breakwater-rivet",trinketName:(r==null?void 0:r.name)??"Breakwater Rivet",detail:"Endured lethal hit at 1 HP!"});return}if(e.side==="enemy"&&e.isObjectiveTarget&&i.objectiveCount>0){i.objectivesBroken=Math.min(i.objectiveCount,i.objectivesBroken+1),n.push({type:"OBJECTIVE_PROGRESS",broken:i.objectivesBroken,total:i.objectiveCount,unitId:e.unitId,unitName:e.name,label:i.objectiveLabel});for(const r of i.enemy.units)Yd(i,r,t,n);if(i.objectivesBroken<i.objectiveCount){e.hp=e.maxHp,e.statuses=[],e.cooldowns=[0,0,0],e.pendingTelegraph=null;const r=i.enemy.units.findIndex((a,o)=>o!==e.teamIndex&&We(a)&&a.invulnerable),s=r!==-1?r:i.enemy.units.findIndex((a,o)=>o!==e.teamIndex&&We(a));if(s!==-1&&i.enemy.activeIndex===e.teamIndex){const a=i.enemy.units[s];i.enemy.activeIndex=s,a.enteredRound=i.round,e.holdsStill&&(a.restTurns=e.actedThisRound?1:2,a.pendingTelegraph=null),n.push({type:"UNIT_SWAPPED",side:"enemy",fromIndex:e.teamIndex,toIndex:s,unitId:a.unitId,unitName:a.name,forced:!0})}return}}e.pendingTelegraph=null,e.statuses=[],n.push({type:"UNIT_KO",side:e.side,unitId:e.unitId,unitName:e.name,reason:"damage"})}function Ur(i,e,t,n,r,s,a){if(!We(e)||e.statuses.some(f=>{var g;return(g=r.core.statuses[f.id])==null?void 0:g.blocksHealing}))return;let o=t;const l=e.trinketId==="cloister-ash-beads",c=!!(a!=null&&a.healer&&a.healer!==e&&a.healer.trinketId==="cloister-ash-beads");(l||c)&&(o*=1.25);const h=e.statuses.some(f=>{const g=r.core.statuses[f.id];return(g==null?void 0:g.ignoresWeather)||(g==null?void 0:g.ignoresWeatherHealing)});if(i.weather&&e.family!=="elemental"&&!h){const f=r.core.weathers[i.weather.id];f!=null&&f.healingMod&&(o*=1+f.healingMod)}const u=Math.max(0,Math.round(o)),d=Math.min(e.maxHp-e.hp,u);e.hp=Math.min(e.maxHp,e.hp+u),s.push({type:"HEAL",side:e.side,unitId:e.unitId,unitName:e.name,amount:d,sourceKind:n,abilityId:a==null?void 0:a.abilityId,statusId:a==null?void 0:a.statusId,hpAfter:e.hp,maxHp:e.maxHp})}function Ps(i,e,t,n,r,s){var o;if(t==="stunned"){if(e.isBoss&&!e.invulnerable)return s.push({type:"STATUS_IMMUNE",side:e.side,unitId:e.unitId,unitName:e.name,statusId:t,reason:"boss"}),!1;if(e.family==="critter")return s.push({type:"PASSIVE_TRIGGERED",side:e.side,unitId:e.unitId,unitName:e.name,passive:"critter_elusive",detail:"Immune to Stun"}),s.push({type:"STATUS_IMMUNE",side:e.side,unitId:e.unitId,unitName:e.name,statusId:t,reason:"critter"}),!1;if(i.weather){const c=r.core.weathers[i.weather.id];if(c!=null&&c.preventStunAndRoot)return s.push({type:"STATUS_IMMUNE",side:e.side,unitId:e.unitId,unitName:e.name,statusId:t,reason:"weather"}),!1}if(e.trinketId==="rail-knot-charm"&&!e.usedTrinketEndure)return e.usedTrinketEndure=!0,s.push({type:"STATUS_IMMUNE",side:e.side,unitId:e.unitId,unitName:e.name,statusId:t,reason:"stun_immune"}),!1;if(ri(e,"stun_immune"))return s.push({type:"STATUS_IMMUNE",side:e.side,unitId:e.unitId,unitName:e.name,statusId:t,reason:"stun_immune"}),!1;const l=e.actedThisRound?n+1:n;return fn(e,r,s,{id:t,duration:l}),!0}const a=r.core.statuses[t];if(a!=null&&a.blocksHealing&&(e.unitId==="ashmere:surveyor"||e.statuses.some(l=>{var c;return(c=r.core.statuses[l.id])==null?void 0:c.wardsSeal})))return s.push({type:"STATUS_IMMUNE",side:e.side,unitId:e.unitId,unitName:e.name,statusId:t,reason:"seal_bearer"}),!1;if(a!=null&&a.roots&&(e.family==="critter"||e.trinketId==="wrights-chalk"||!!(i.weather&&((o=r.core.weathers[i.weather.id])!=null&&o.preventStunAndRoot))||e.statuses.some(c=>{var h;return(h=r.core.statuses[c.id])==null?void 0:h.immuneToRoot})))return s.push({type:"STATUS_IMMUNE",side:e.side,unitId:e.unitId,unitName:e.name,statusId:t,reason:"root_immune"}),!1;if(fn(e,r,s,{id:t,duration:n}),a!=null&&a.immuneToRoot){const l=[];for(const c of e.statuses){const h=r.core.statuses[c.id];h!=null&&h.roots?s.push({type:"STATUS_EXPIRED",side:e.side,unitId:e.unitId,unitName:e.name,statusId:c.id,statusName:h.name??c.id}):l.push(c)}e.statuses=l}return!0}function fn(i,e,t,n){const r=i.statuses.find(a=>a.id===n.id);r?(r.duration=n.duration,n.base!==void 0&&(r.base=n.base),n.healPct!==void 0&&(r.healPct=n.healPct),n.family!==void 0&&(r.family=n.family),n.sourcePower!==void 0&&(r.sourcePower=n.sourcePower),n.sourceUnitId!==void 0&&(r.sourceUnitId=n.sourceUnitId),n.expiresAfterRound!==void 0&&(r.expiresAfterRound=n.expiresAfterRound)):i.statuses.push({...n});const s=e.core.statuses[n.id];t.push({type:"STATUS_APPLIED",side:i.side,unitId:i.unitId,unitName:i.name,statusId:n.id,statusName:(s==null?void 0:s.name)??n.id,duration:n.duration})}function o_(i,e,t){var r;const n=[];for(const s of i.delayedStrikes){if(s.roundsRemaining-=1,s.roundsRemaining>0){n.push(s);continue}const a=mt(i,s.targetSide);if(!We(a))continue;if($d(a,e)){t.push({type:"ATTACK_MISSED",attackerSide:s.sourceSide,attackerId:s.sourceUnitId,targetSide:s.targetSide,targetId:a.unitId,abilityId:s.abilityId,reason:"deflected"});continue}const o=Bt(s.family,a.family),l=Lr(s.family,a.family);let c=s.base*(1+s.sourcePower/20)*l;if(i.weather){const h=e.core.weathers[i.weather.id],u=(r=h==null?void 0:h.familyDamageBonus)==null?void 0:r[s.family];u&&(c*=1+u)}Is(i,{sourceSide:s.sourceSide,sourceId:s.sourceUnitId,target:a,rawAmount:c,effectiveness:o,sourceKind:"delayed",abilityId:s.abilityId,pack:e,events:t})}i.delayedStrikes=n}function l_(i,e,t,n,r){for(const s of[e,t]){const a=mt(i,s);if(!We(a))continue;const o=[...a.statuses];for(const c of o){if(!We(a))break;const h=n.core.statuses[c.id];if(h){if(h.kind==="dot"&&c.base!==void 0){const u=c.family??"elemental",d=Bt(u,a.family),f=Lr(u,a.family),g=c.base*(1+(c.sourcePower??0)/20)*f;Is(i,{sourceSide:Ei(s),sourceId:c.sourceUnitId??"dot",target:a,rawAmount:g,effectiveness:d,sourceKind:"dot",statusId:c.id,pack:n,events:r})}else if(h.kind==="hot"&&(c.healPct!==void 0||c.base!==void 0)){const u=c.healPct!==void 0?Math.max(1,Math.round(a.maxHp*c.healPct)):(c.base??0)*(1+(c.sourcePower??0)/20);Ur(i,a,u,"hot",n,r,{statusId:c.id})}}}const l=Yt(i,s);for(let c=0;c<l.units.length;c++){if(c===l.activeIndex)continue;const h=l.units[c];if(We(h))for(const u of[...h.statuses]){const d=n.core.statuses[u.id];if(!d||d.kind!=="hot"||u.healPct===void 0&&u.base===void 0)continue;const f=u.healPct!==void 0?Math.max(1,Math.round(h.maxHp*u.healPct)):(u.base??0)*(1+(u.sourcePower??0)/20);Ur(i,h,f,"hot",n,r,{statusId:u.id})}}}}function c_(i,e,t,n,r){if(!i.weather)return;const s=n.core.weathers[i.weather.id];if(s!=null&&s.endOfRoundDamage)for(const a of[e,t]){const o=mt(i,a);if(!We(o))continue;if(o.family==="elemental"){r.push({type:"PASSIVE_TRIGGERED",side:o.side,unitId:o.unitId,unitName:o.name,passive:"elemental_weatherproof",detail:`Ignored ${i.weather.name} damage`});continue}const l=s.endOfRoundDamage.family,c=Bt(l,o.family),h=Lr(l,o.family),u=s.endOfRoundDamage.base*(1+o.level*.25)*h;Is(i,{sourceSide:Ei(a),sourceId:`weather:${i.weather.id}`,target:o,rawAmount:u,effectiveness:c,sourceKind:"weather",pack:n,events:r})}i.weather.roundsRemaining-=1,i.weather.roundsRemaining<=0&&(r.push({type:"WEATHER_EXPIRED",weatherId:i.weather.id,weatherName:i.weather.name}),i.weather=null)}function d_(i,e,t,n,r){for(const s of[e,t]){const a=mt(i,s);if(We(a)&&a.family==="humanoid"&&a.dealtDamageThisRound){const o=Math.max(1,Math.round(a.maxHp*.04));r.push({type:"PASSIVE_TRIGGERED",side:a.side,unitId:a.unitId,unitName:a.name,passive:"humanoid_recovery",detail:"Recovered 4% Max HP after attacking"}),Ur(i,a,o,"passive",n,r)}}}function u_(i,e,t){const n=[...i.player.units,...i.enemy.units];for(const r of n){for(let l=0;l<3;l++)r.cooldowns[l]>0&&(r.cooldowns[l]=Math.max(0,r.cooldowns[l]-1));if(r.healCooldown>0&&(r.healCooldown=Math.max(0,r.healCooldown-1)),r.dragonkinBuffActive=r.dragonkinBuffPending,r.dragonkinBuffPending=!1,!We(r))continue;let s=!1,a=!1;const o=[];for(const l of r.statuses){if(l.id==="undead_immortal"){if(l.expiresAfterRound!==void 0&&i.round>=l.expiresAfterRound){a=!0;const c=e.core.statuses[l.id];t.push({type:"STATUS_EXPIRED",side:r.side,unitId:r.unitId,unitName:r.name,statusId:l.id,statusName:(c==null?void 0:c.name)??l.id});continue}o.push(l);continue}if(l.duration-=1,l.duration<=0){const c=e.core.statuses[l.id];t.push({type:"STATUS_EXPIRED",side:r.side,unitId:r.unitId,unitName:r.name,statusId:l.id,statusName:(c==null?void 0:c.name)??l.id}),l.id==="stunned"&&(s=!0)}else o.push(l)}r.statuses=o,s&&!a&&fn(r,e,t,{id:"stun_immune",duration:2}),a&&(r.hp=0,r.statuses=[],t.push({type:"UNIT_KO",side:r.side,unitId:r.unitId,unitName:r.name,reason:"undead_expired"}))}}function ar(i,e,t){const n=i.player.units.some(We),s=!(i.objectiveCount>0&&i.objectivesBroken>=i.objectiveCount)&&!i.enemyYielded&&i.enemy.units.some(We);if(n&&s)return!1;const a=n?"player":"enemy";i.phase="FINISHED",i.winner=a;const o=e.getLevelCap(),l=a==="player"?td(i.player.units.map(c=>({unitId:c.unitId,baseStats:c.baseStats,level:c.level,xp:c.xp,rank:c.rank,hpMultiplier:c.hpMultiplier})),i.xpReward,o).map(c=>{const h=e.book.units[c.unitId];if(h!=null&&h.abilityPool&&c.newLevel>c.oldLevel){const u=h.abilityPool.filter(d=>d.unlockLevel>c.oldLevel&&d.unlockLevel<=c.newLevel).map(d=>d.id);if(u.length>0)return{...c,unlockedAbilityIds:u}}return c}):[];return t.push({type:"BATTLE_END",winner:a,round:i.round,xpResults:l}),!0}const Ko="ab-hud-styles",jd=`
.ab-root {
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  min-height: 600px;
  background: #0d1016;
  color: #eae0d0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  font-size: 14px;
  line-height: 1.35;
  overflow: hidden;
  user-select: none;
  -webkit-user-select: none;
  -webkit-tap-highlight-color: transparent;
  box-sizing: border-box;
  border-radius: 12px;
  border: 1px solid rgba(154, 124, 78, 0.28);
  box-shadow: 0 18px 46px rgba(0, 0, 0, 0.6);
}

/* ── Full-Bleed Enveloping Arena Backdrop ─────────────────────────────────── */
.ab-arena-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  pointer-events: none;
}

.ab-arena-bg-img,
.ab-arena-bg-fade {
  position: absolute;
  top: -4%;
  left: -5%;
  width: 110%;
  height: 108%;
  max-width: none;
  max-height: none;
  object-fit: cover;
  object-position: center 42%;
  display: block;
  transform: translate3d(0, 0, 0);
  will-change: transform, opacity;
}

.ab-arena-bg-soft {
  position: absolute;
  top: -4%;
  left: -5%;
  width: 110%;
  height: 108%;
  max-width: none;
  max-height: none;
  object-fit: cover;
  object-position: center 42%;
  pointer-events: none;
  opacity: 0;
  transition: opacity 450ms ease;
}

.ab-arena-bg-soft.is-ready {
  opacity: 1;
}

.ab-arena-fx {
  position: absolute;
  top: -4%;
  left: -5%;
  width: 110%;
  height: 108%;
  /* The page caps canvases at 100%, which would slide this off the painting. */
  max-width: none;
  max-height: none;
  pointer-events: none;
}

.ab-arena-bg-img {
  opacity: 0;
  transition: opacity 280ms ease;
}

.ab-arena-bg-img.is-loaded {
  opacity: 1;
}

.ab-arena-bg-fade {
  opacity: 0;
  transition: opacity 450ms ease;
}

.ab-arena-bg-fade.is-visible {
  opacity: 1;
}

.ab-arena-bg-vignette {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(
      180deg,
      rgba(10, 12, 16, 0.34) 0%,
      rgba(10, 12, 16, 0.04) 22%,
      rgba(10, 12, 16, 0.02) 74%,
      rgba(10, 12, 16, 0.44) 100%
    ),
    radial-gradient(ellipse at 50% 50%, rgba(0, 0, 0, 0) 56%, rgba(8, 10, 14, 0.36) 100%);
}

.ab-root *,
.ab-root *::before,
.ab-root *::after {
  box-sizing: border-box;
}

/* ── Unified Top HUD Bar (Nameplates + Wedged Center Crest + Action Ribbons) ── */
.ab-top-bar {
  position: relative;
  z-index: 20;
  display: flex;
  flex-direction: column;
  padding: calc(8px + env(safe-area-inset-top, 0px)) 10px 4px;
  background: transparent;
  border-bottom: none;
}

.ab-header-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  align-items: start;
  gap: 8px;
}

.ab-unit-col {
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 0;
}

.ab-center-crest {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding-top: 1px;
  min-width: 72px;
  max-width: 152px;
}

.ab-round-badge {
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #c9bca7;
  background: rgba(16, 18, 24, 0.72);
  border: 1px solid rgba(182, 150, 98, 0.36);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border-radius: 999px;
  padding: 2px 9px;
  white-space: nowrap;
}

.ab-weather-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  padding: 2px 9px;
  border-radius: 999px;
  background: rgba(24, 34, 42, 0.84);
  border: 1px solid rgba(136, 194, 216, 0.5);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  color: #dcebf2;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.01em;
  max-width: 100%;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.ab-weather-pill.ab-hidden {
  display: none;
}

.ab-objective-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 2px 8px;
  border-radius: 999px;
  background: rgba(54, 42, 20, 0.9);
  border: 1px solid rgba(212, 168, 72, 0.65);
  color: #f3d88b;
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.02em;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}

.ab-objective-pill.ab-hidden {
  display: none;
}

.ab-weather-turns {
  font-size: 10.5px;
  color: #9ec4d4;
  font-variant-numeric: tabular-nums;
}

.ab-crest-tools {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  margin-top: 1px;
}

.ab-crest-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 26px;
  height: 22px;
  padding: 0 7px;
  border-radius: 999px;
  border: 1px solid rgba(182, 150, 98, 0.34);
  background: rgba(16, 18, 24, 0.68);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  color: #d7ccb9;
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
  touch-action: manipulation;
  transition: background 120ms ease, border-color 120ms ease, color 120ms ease;
}

.ab-crest-btn:hover {
  background: rgba(42, 36, 28, 0.92);
  border-color: #d8a24c;
  color: #fff2d6;
}

.ab-crest-btn.ab-active {
  background: rgba(216, 162, 76, 0.26);
  border-color: #d8a24c;
  color: #f6d598;
}

.ab-icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 32px;
  height: 30px;
  padding: 0 8px;
  border-radius: 7px;
  border: 1px solid rgba(122, 92, 50, 0.45);
  background: rgba(30, 27, 23, 0.92);
  color: #eae0d0;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  touch-action: manipulation;
  transition: background 120ms ease, border-color 120ms ease;
}

.ab-icon-btn:hover {
  background: rgba(48, 41, 33, 0.96);
  border-color: #d8a24c;
}

.ab-icon-btn.ab-active {
  background: rgba(216, 162, 76, 0.22);
  border-color: #d8a24c;
  color: #f6d598;
}

/* ── Symmetrical Unit Frames & Hanging Live Action Ribbons ───────────────── */
.ab-unit-frame {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 7px 9px;
  border-radius: 9px;
  background: rgba(14, 16, 22, 0.66);
  border: 1px solid rgba(182, 150, 98, 0.36);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.38);
  min-width: 0;
  cursor: pointer;
  transition: border-color 140ms ease, background 140ms ease, box-shadow 140ms ease;
}

.ab-unit-frame:hover,
.ab-unit-frame.ab-log-open {
  border-color: rgba(216, 162, 76, 0.72);
  background: rgba(18, 21, 29, 0.78);
}

.ab-unit-frame.ab-enemy {
  text-align: right;
}

.ab-action-ribbon {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 5px 9px;
  border-radius: 8px;
  background: rgba(12, 15, 22, 0.74);
  border: 1px solid rgba(182, 150, 98, 0.3);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.34);
  cursor: pointer;
  min-width: 0;
  transition: opacity 420ms ease, background 280ms ease, border-color 280ms ease, box-shadow 280ms ease;
}

.ab-action-ribbon.ab-ribbon-player {
  border-left: 3px solid var(--ab-ribbon-accent, #d8a24c);
  text-align: left;
}

.ab-action-ribbon.ab-ribbon-enemy {
  border-right: 3px solid var(--ab-ribbon-accent, #d96b5c);
  text-align: right;
}

.ab-action-ribbon.is-empty {
  display: none;
}

.ab-action-ribbon.is-fresh {
  opacity: 1;
  background: rgba(20, 24, 34, 0.88);
  border-color: rgba(232, 192, 114, 0.62);
  box-shadow: 0 0 0 1px rgba(232, 192, 114, 0.28), 0 6px 18px rgba(0, 0, 0, 0.5);
  animation: ab-ribbon-pop 280ms cubic-bezier(0.22, 1, 0.36, 1);
}

.ab-action-ribbon.is-settled {
  opacity: 0.84;
}

.ab-action-ribbon:hover {
  opacity: 1;
  border-color: rgba(216, 162, 76, 0.72);
}

.ab-ribbon-main {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 3px 6px;
  font-size: 11.5px;
  line-height: 1.25;
}

.ab-action-ribbon.ab-ribbon-enemy .ab-ribbon-main {
  justify-content: flex-end;
}

.ab-ribbon-title {
  font-weight: 700;
  color: #f4ead9;
  letter-spacing: 0.01em;
}

.ab-ribbon-outcome {
  font-weight: 600;
  color: #d9cbb6;
  font-variant-numeric: tabular-nums;
}

.ab-ribbon-outcome.ab-tone-strong { color: #86e6a6; }
.ab-ribbon-outcome.ab-tone-weak { color: #e8a092; }
.ab-ribbon-outcome.ab-tone-damage { color: #f6dcb8; }
.ab-ribbon-outcome.ab-tone-heal { color: #7ee29f; }
.ab-ribbon-outcome.ab-tone-status { color: #e8c374; }
.ab-ribbon-outcome.ab-tone-weather { color: #9fd8ef; }
.ab-ribbon-outcome.ab-tone-ko { color: #ff8e7e; }
.ab-ribbon-outcome.ab-tone-telegraph { color: #ffb4a6; }

.ab-ribbon-detail {
  font-size: 10.5px;
  line-height: 1.25;
  color: #b7ab98;
}

@keyframes ab-ribbon-pop {
  0% {
    opacity: 0.35;
    transform: translateY(-4px) scale(0.985);
  }
  100% {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@media (max-width: 540px) {
  .ab-top-bar {
    padding: calc(6px + env(safe-area-inset-top, 0px)) 6px 4px;
  }
  .ab-header-grid {
    gap: 5px;
  }
  .ab-center-crest {
    min-width: 58px;
    max-width: 96px;
    gap: 3px;
  }
  .ab-unit-frame {
    padding: 5px 7px;
  }
  .ab-unit-name {
    font-size: 12px;
    min-width: 54px;
  }
  .ab-weather-pill {
    font-size: 9.5px;
    padding: 2px 6px;
  }
  .ab-action-ribbon {
    padding: 4px 6px;
  }
  .ab-ribbon-main {
    font-size: 10.5px;
  }
  .ab-ribbon-detail {
    font-size: 9.5px;
  }
}

.ab-unit-header {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 2px 6px;
  min-width: 0;
}

.ab-unit-frame.ab-enemy .ab-unit-header {
  flex-direction: row-reverse;
}

.ab-unit-name {
  font-family: "Iowan Old Style", "Palatino Linotype", Georgia, serif;
  font-size: 13px;
  font-weight: 700;
  line-height: 1.2;
  color: #f3eadb;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1 1 auto;
  min-width: 82px;
}

.ab-unit-level {
  font-size: 11px;
  font-weight: 700;
  color: #d8a24c;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}

.ab-unit-subrow {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 3px 6px;
  font-size: 11px;
  color: #a99d8b;
}

.ab-unit-frame.ab-enemy .ab-unit-subrow {
  flex-direction: row-reverse;
}

.ab-inline-statuses {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 3px;
  min-width: 0;
  flex: 1 1 auto;
}

.ab-inline-statuses:empty {
  display: none;
}

.ab-unit-frame.ab-enemy .ab-inline-statuses {
  justify-content: flex-end;
}

.ab-family-tag {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-weight: 600;
  white-space: nowrap;
}

.ab-family-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
}

.ab-first-tag {
  font-size: 10px;
  font-weight: 700;
  color: #f5d488;
  white-space: nowrap;
}

.ab-boss-tag {
  display: inline-block;
  padding: 1px 5px;
  border-radius: 4px;
  background: rgba(199, 107, 92, 0.25);
  border: 1px solid rgba(217, 107, 92, 0.65);
  color: #f5a69b;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.ab-mastery-badge {
  display: inline-block;
  padding: 1px 5px;
  border-radius: 4px;
  background: rgba(216, 162, 76, 0.2);
  border: 1px solid rgba(216, 162, 76, 0.65);
  color: #f7dca8;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.06em;
  flex-shrink: 0;
}

.ab-reserve-pips {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.ab-pip {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  border: 1px solid rgba(234, 224, 208, 0.45);
  background: rgba(109, 168, 130, 0.85);
}

.ab-pip.ab-pip-active {
  background: #d8a24c;
  border-color: #f7dca8;
  box-shadow: 0 0 6px rgba(216, 162, 76, 0.65);
}

.ab-pip.ab-pip-ko {
  background: rgba(60, 52, 46, 0.7);
  border-color: rgba(130, 118, 106, 0.4);
}

.ab-hp-track {
  position: relative;
  height: 14px;
  border-radius: 7px;
  background: rgba(14, 12, 10, 0.9);
  border: 1px solid rgba(122, 92, 50, 0.35);
  overflow: hidden;
}

.ab-hp-fill {
  height: 100%;
  background: linear-gradient(90deg, #4f8e66 0%, #6da882 100%);
  transition: width 240ms ease;
}

.ab-hp-fill.ab-hp-mid {
  background: linear-gradient(90deg, #b88234 0%, #d8a24c 100%);
}

.ab-hp-fill.ab-hp-low {
  background: linear-gradient(90deg, #9d4237 0%, #d96b5c 100%);
}

.ab-hp-track.ab-bearing-track {
  border-color: rgba(201, 168, 92, 0.6);
}

.ab-hp-fill.ab-bearing-fill {
  background: linear-gradient(90deg, #7d8288 0%, #a9adb1 55%, #c9a85c 100%);
}

.ab-hp-text {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  font-weight: 700;
  color: #f8f2e8;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.9);
  font-variant-numeric: tabular-nums;
}

.ab-status-row {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.ab-status-row:empty {
  display: none;
}

.ab-unit-frame.ab-enemy .ab-status-row {
  justify-content: flex-end;
}

.ab-status-pill {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 0 5px;
  border-radius: 4px;
  font-size: 9.5px;
  font-weight: 700;
  line-height: 1.45;
  background: rgba(45, 39, 33, 0.92);
  border: 1px solid rgba(169, 157, 139, 0.38);
  color: #e2d8c7;
  white-space: nowrap;
}

.ab-status-pill.ab-status-buff,
.ab-status-pill.ab-status-hot {
  border-color: rgba(109, 168, 130, 0.65);
  color: #bce4ca;
}

.ab-status-pill.ab-status-debuff,
.ab-status-pill.ab-status-dot {
  border-color: rgba(217, 107, 92, 0.65);
  color: #f3b8ae;
}

/* ── Stage Viewport (full-card WebGL canvas behind floating HUD) ─────────── */
.ab-stage-wrap {
  position: relative;
  z-index: 10;
  flex: 1 1 auto;
  min-height: 290px;
  overflow: hidden;
  background: transparent;
  pointer-events: none;
}

.ab-stage-wrap > .ab-popover,
.ab-stage-wrap > .ab-drawer-backdrop {
  pointer-events: auto;
}

.ab-stage-slot {
  position: absolute;
  top: 28px;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 5;
  width: 100%;
  pointer-events: none;
}

/* ── Floating Combat Callouts ────────────────────────────────────────────── */
.ab-callouts-layer {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 15;
  overflow: hidden;
}

.ab-callout {
  position: absolute;
  top: 52%;
  transform: translate(-50%, 0);
  font-family: "Iowan Old Style", Georgia, serif;
  font-size: 19px;
  font-weight: 800;
  letter-spacing: 0.02em;
  white-space: nowrap;
  text-shadow: 0 2px 6px rgba(0, 0, 0, 0.95), 0 0 2px rgba(0, 0, 0, 1);
  animation: ab-callout-rise 950ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

.ab-callout.ab-side-player { left: 26%; }
.ab-callout.ab-side-enemy { left: 74%; }
.ab-callout.ab-side-center { left: 50%; top: 26%; }

.ab-callout-damage { color: #f6e7cf; }
.ab-callout-strong { color: #7ee29f; font-size: 22px; }
.ab-callout-weak { color: #e89c8f; font-size: 17px; }
.ab-callout-heal { color: #7ee29f; }
.ab-callout-miss { color: #b7c2c8; font-style: italic; }
.ab-callout-status { color: #e8c374; font-size: 16px; }
.ab-callout-passive { color: #d8b5ff; font-size: 16px; }
.ab-callout-weather { color: #9fd8ef; font-size: 17px; }

@keyframes ab-callout-rise {
  0% {
    opacity: 0;
    transform: translate(-50%, 10px) scale(0.92);
  }
  18% {
    opacity: 1;
    transform: translate(-50%, -4px) scale(1.04);
  }
  80% {
    opacity: 1;
    transform: translate(-50%, -32px) scale(1);
  }
  100% {
    opacity: 0;
    transform: translate(-50%, -46px) scale(0.96);
  }
}

/* ── Collapsible Tactical Combat Log & Settings Popover ──────────────────── */
.ab-popover {
  position: absolute;
  top: 6px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 35;
  width: min(360px, calc(100% - 20px));
  border-radius: 10px;
  background: rgba(20, 18, 16, 0.95);
  border: 1px solid rgba(166, 128, 72, 0.55);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.65);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  overflow: hidden;
}

.ab-popover.ab-hidden {
  display: none;
}

.ab-popover-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 11px;
  border-bottom: 1px solid rgba(122, 92, 50, 0.35);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: #d8a24c;
}

.ab-log-body {
  max-height: 220px;
  overflow-y: auto;
  padding: 8px 10px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 12px;
  font-variant-numeric: tabular-nums;
}

.ab-log-row {
  padding: 3px 6px;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.03);
  color: #dfd5c4;
}

.ab-log-row.ab-tone-system {
  text-align: center;
  background: transparent;
  color: #a99d8b;
  font-weight: 600;
  padding-top: 6px;
}

.ab-log-row.ab-tone-strong { color: #8be0a7; }
.ab-log-row.ab-tone-weak { color: #e2a498; }
.ab-log-row.ab-tone-heal { color: #8be0a7; }
.ab-log-row.ab-tone-weather { color: #9fd8ef; }
.ab-log-row.ab-tone-status { color: #e9c983; }
.ab-log-row.ab-tone-ko { color: #f28a7c; font-weight: 700; }

.ab-settings-body {
  padding: 10px 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ab-setting-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  font-size: 13px;
}

.ab-segmented {
  display: inline-flex;
  border-radius: 7px;
  border: 1px solid rgba(122, 92, 50, 0.5);
  overflow: hidden;
  background: rgba(16, 14, 12, 0.85);
}

.ab-segmented button {
  border: 0;
  background: transparent;
  color: #a99d8b;
  padding: 5px 10px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}

.ab-segmented button.ab-active {
  background: rgba(216, 162, 76, 0.25);
  color: #f6d598;
}

/* ── Ability Tooltip Popover ─────────────────────────────────────────────── */
.ab-tooltip {
  position: absolute;
  left: 10px;
  right: 10px;
  bottom: 10px;
  z-index: 30;
  max-width: 440px;
  margin: 0 auto;
  padding: 10px 12px;
  border-radius: 10px;
  background: rgba(21, 18, 15, 0.96);
  border: 1px solid rgba(216, 162, 76, 0.55);
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.7);
  pointer-events: none;
}

.ab-tooltip.ab-hidden {
  display: none;
}

.ab-tooltip-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-family: "Iowan Old Style", Georgia, serif;
  font-size: 15px;
  font-weight: 700;
  color: #f5ecdc;
  margin-bottom: 4px;
}

.ab-tooltip-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  font-size: 11px;
  color: #b8ac98;
  margin-bottom: 6px;
}

.ab-tooltip-desc {
  font-size: 12.5px;
  color: #e4dac9;
  line-height: 1.4;
}

/* ── Bottom Action Dock (floating translucent cards over full-bleed scene) ─ */
.ab-dock {
  position: relative;
  z-index: 20;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 6px 12px calc(12px + env(safe-area-inset-bottom, 0px));
  background: transparent;
  border-top: none;
}

.ab-dock-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 6px 10px;
  border-radius: 8px;
  background: rgba(216, 162, 76, 0.14);
  border: 1px solid rgba(216, 162, 76, 0.45);
  color: #f5dca6;
  font-size: 12px;
  font-weight: 600;
}

.ab-dock-banner.ab-hidden {
  display: none;
}

.ab-pass-btn {
  min-height: 44px;
  padding: 6px 14px;
  border-radius: 7px;
  border: 1px solid #d8a24c;
  background: rgba(216, 162, 76, 0.24);
  color: #fbf0d8;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  touch-action: manipulation;
  white-space: nowrap;
}

.ab-pass-btn:hover:not(:disabled) {
  background: rgba(216, 162, 76, 0.38);
}

.ab-dock-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}

@media (min-width: 680px) {
  .ab-dock-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

.ab-action-btn {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 4px;
  min-height: 56px;
  padding: 8px 10px;
  border-radius: 9px;
  border: 1px solid rgba(182, 150, 98, 0.44);
  border-left-width: 4px;
  background: linear-gradient(180deg, rgba(16, 18, 24, 0.72) 0%, rgba(12, 14, 20, 0.82) 100%);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.42);
  color: #f2e8d8;
  text-align: left;
  cursor: pointer;
  touch-action: manipulation;
  transition: transform 90ms ease, border-color 120ms ease, background 120ms ease;
}

.ab-action-btn:hover:not(:disabled) {
  border-color: #d8a24c;
  background: linear-gradient(180deg, rgba(32, 30, 32, 0.84) 0%, rgba(20, 19, 22, 0.9) 100%);
}

.ab-action-btn:active:not(:disabled) {
  transform: translateY(1px);
}

.ab-action-btn:disabled {
  opacity: 0.48;
  cursor: not-allowed;
}

.ab-action-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  width: 100%;
}

.ab-action-name {
  font-size: 12px;
  font-weight: 700;
  line-height: 1.2;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.ab-hotkey {
  font-size: 10px;
  font-weight: 700;
  color: #a99d8b;
  background: rgba(14, 12, 10, 0.7);
  border: 1px solid rgba(122, 92, 50, 0.35);
  border-radius: 4px;
  padding: 1px 5px;
  flex-shrink: 0;
}

.ab-action-badges {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px;
  font-size: 11px;
  color: #a99d8b;
}

.ab-badge {
  display: inline-flex;
  align-items: center;
  padding: 1px 5px;
  border-radius: 4px;
  font-size: 10px;
  font-weight: 700;
  line-height: 1.25;
}

.ab-badge-strong {
  background: rgba(109, 168, 130, 0.22);
  border: 1px solid rgba(109, 168, 130, 0.65);
  color: #8ee5ac;
}

.ab-badge-weak {
  background: rgba(217, 107, 92, 0.2);
  border: 1px solid rgba(217, 107, 92, 0.6);
  color: #f3a498;
}

.ab-badge-cd {
  background: rgba(130, 118, 106, 0.25);
  border: 1px solid rgba(169, 157, 139, 0.45);
  color: #d4c8b6;
}

.ab-badge-acc {
  background: rgba(136, 194, 216, 0.16);
  border: 1px solid rgba(136, 194, 216, 0.45);
  color: #a9d9ec;
}

.ab-badge-stunned {
  background: rgba(217, 107, 92, 0.28);
  border: 1px solid rgba(217, 107, 92, 0.7);
  color: #ffb8ad;
}

.ab-badge-bonus {
  background: rgba(216, 162, 76, 0.24);
  border: 1px solid rgba(216, 162, 76, 0.7);
  color: #f7d795;
}

.ab-swap-btn {
  border-left-color: #d8a24c;
}

.ab-heal-btn {
  border-left-color: #6da882;
  min-height: 44px;
  grid-column: 1 / -1;
}

@media (min-width: 680px) {
  .ab-heal-btn {
    grid-column: auto;
    min-height: 56px;
  }
}

/* ── Slide-Up Swap Drawer ────────────────────────────────────────────────── */
.ab-drawer-backdrop {
  position: absolute;
  inset: 0;
  z-index: 40;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  background: rgba(10, 9, 8, 0.62);
  backdrop-filter: blur(3px);
  -webkit-backdrop-filter: blur(3px);
}

.ab-drawer-backdrop.ab-hidden {
  display: none;
}

.ab-drawer {
  background: #1b1814;
  border-top: 1px solid rgba(216, 162, 76, 0.55);
  border-radius: 14px 14px 0 0;
  padding: 12px 12px calc(14px + env(safe-area-inset-bottom, 0px));
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-height: 75%;
  overflow-y: auto;
  box-shadow: 0 -10px 30px rgba(0, 0, 0, 0.7);
}

.ab-drawer-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.ab-drawer-title {
  font-family: "Iowan Old Style", Georgia, serif;
  font-size: 16px;
  font-weight: 700;
  color: #f3eadb;
}

.ab-swap-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ab-swap-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  min-height: 52px;
  padding: 9px 11px;
  border-radius: 9px;
  border: 1px solid rgba(122, 92, 50, 0.45);
  background: rgba(34, 29, 24, 0.95);
  color: #f2e8d8;
  cursor: pointer;
  text-align: left;
  width: 100%;
  touch-action: manipulation;
}

.ab-swap-card:hover:not(:disabled) {
  border-color: #d8a24c;
  background: rgba(46, 39, 31, 0.98);
}

.ab-swap-card:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* ── Full In-Stage Modal Overlays (Team Select, Victory, Defeat) ─────────── */
.ab-overlay {
  position: absolute;
  inset: 0;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: calc(14px + env(safe-area-inset-top, 0px)) 12px calc(14px + env(safe-area-inset-bottom, 0px));
  background: rgba(12, 10, 9, 0.84);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
}

.ab-overlay.ab-hidden {
  display: none;
}

.ab-modal {
  width: min(680px, 100%);
  max-height: 100%;
  display: flex;
  flex-direction: column;
  border-radius: 12px;
  background: #181512;
  border: 1px solid rgba(186, 142, 74, 0.55);
  box-shadow: 0 18px 44px rgba(0, 0, 0, 0.78);
  overflow: hidden;
}

.ab-modal-header {
  padding: 12px 14px;
  border-bottom: 1px solid rgba(122, 92, 50, 0.35);
  background: rgba(30, 26, 21, 0.95);
}

.ab-modal-kicker {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #d8a24c;
}

.ab-modal-title {
  font-family: "Iowan Old Style", Georgia, serif;
  font-size: 20px;
  font-weight: 700;
  color: #f6eedf;
  margin-top: 2px;
}

.ab-modal-body {
  padding: 12px 14px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ab-modal-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 10px 14px;
  border-top: 1px solid rgba(122, 92, 50, 0.35);
  background: rgba(24, 20, 17, 0.95);
}

.ab-footer-lead {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  flex: 1 1 200px;
}

.ab-footer-lead-main {
  font-size: 12px;
  font-weight: 700;
  color: #f4dfb0;
}

.ab-footer-lead-sub {
  font-size: 10.5px;
  color: #a99d8b;
}

.ab-footer-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.ab-color-key {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 12px;
  padding: 5px 9px;
  border-radius: 7px;
  background: rgba(14, 16, 22, 0.72);
  border: 1px solid rgba(154, 130, 90, 0.24);
  font-size: 10.5px;
  color: #cfc4b2;
}

.ab-key-item {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  white-space: nowrap;
}

.ab-key-swatch {
  width: 4px;
  height: 12px;
  border-radius: 2px;
  display: inline-block;
}

.ab-lead-badge {
  display: inline-flex;
  align-items: center;
  padding: 1px 6px;
  border-radius: 4px;
  background: rgba(216, 162, 76, 0.28);
  border: 1px solid rgba(236, 192, 108, 0.85);
  color: #ffebb8;
  font-size: 9.5px;
  font-weight: 800;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  white-space: nowrap;
}

.ab-reserve-badge {
  display: inline-flex;
  align-items: center;
  padding: 1px 6px;
  border-radius: 4px;
  background: rgba(120, 114, 106, 0.2);
  border: 1px solid rgba(169, 157, 139, 0.35);
  color: #beb29f;
  font-size: 9.5px;
  font-weight: 700;
  white-space: nowrap;
}

.ab-make-lead-btn {
  padding: 2px 7px;
  border-radius: 999px;
  border: 1px solid rgba(216, 162, 76, 0.55);
  background: rgba(216, 162, 76, 0.14);
  color: #f4d69a;
  font-size: 10px;
  font-weight: 700;
  cursor: pointer;
  white-space: nowrap;
}

.ab-make-lead-btn:hover {
  background: rgba(216, 162, 76, 0.3);
}

.ab-roster-toolbar {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 6px;
}

.ab-btn-primary {
  min-height: 44px;
  padding: 9px 18px;
  border-radius: 8px;
  border: 1px solid #d8a24c;
  background: linear-gradient(180deg, #c68e3b 0%, #9b6b24 100%);
  color: #16120e;
  font-size: 14px;
  font-weight: 800;
  cursor: pointer;
  touch-action: manipulation;
}

.ab-btn-primary:hover:not(:disabled) {
  filter: brightness(1.08);
}

.ab-btn-primary:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.ab-btn-secondary {
  min-height: 44px;
  padding: 9px 16px;
  border-radius: 8px;
  border: 1px solid rgba(169, 157, 139, 0.45);
  background: rgba(36, 31, 26, 0.95);
  color: #eae0d0;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  touch-action: manipulation;
}

.ab-btn-secondary:hover {
  border-color: #d8a24c;
}

.ab-enemy-preview {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  padding: 8px 10px;
  border-radius: 8px;
  background: rgba(14, 12, 10, 0.65);
  border: 1px solid rgba(122, 92, 50, 0.25);
}

.ab-enemy-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 8px;
  border-radius: 6px;
  background: rgba(39, 34, 28, 0.9);
  font-size: 12px;
  color: #e4dac9;
}

.ab-intel-section {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ab-section-label {
  font-size: 10.5px;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #c9a76a;
}

.ab-intel-card {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 9px 11px;
  border-radius: 9px;
  background: rgba(14, 17, 24, 0.85);
  border: 1px solid rgba(136, 166, 198, 0.3);
  border-left: 3px solid var(--ab-intel-accent, #d96b5c);
}

.ab-intel-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}

.ab-intel-name {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: "Iowan Old Style", Georgia, serif;
  font-size: 14px;
  font-weight: 700;
  color: #f5ecdc;
}

.ab-intel-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.ab-intel-pill {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 2px 7px;
  border-radius: 5px;
  font-size: 10.5px;
  font-weight: 700;
  line-height: 1.25;
}

.ab-intel-pill-good {
  background: rgba(109, 168, 130, 0.2);
  border: 1px solid rgba(109, 168, 130, 0.58);
  color: #93e8b1;
}

.ab-intel-pill-warn {
  background: rgba(217, 107, 92, 0.2);
  border: 1px solid rgba(217, 107, 92, 0.58);
  color: #f8b3a8;
}

.ab-intel-pill-info {
  background: rgba(136, 194, 216, 0.16);
  border: 1px solid rgba(136, 194, 216, 0.45);
  color: #b4e0f2;
}

.ab-intel-pill-trait {
  background: rgba(216, 162, 76, 0.14);
  border: 1px solid rgba(216, 162, 76, 0.42);
  color: #ebd4a4;
}

.ab-intel-moves {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(175px, 1fr));
  gap: 5px;
  margin-top: 2px;
}

.ab-intel-move {
  padding: 5px 7px;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.035);
  border: 1px solid rgba(160, 146, 124, 0.2);
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.ab-intel-move-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  font-weight: 700;
  color: #f1e6d4;
}

.ab-intel-move-desc {
  font-size: 10px;
  line-height: 1.3;
  color: #b7ab98;
}

.ab-roster-moves-strip {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 5px;
  width: 100%;
  margin-top: 5px;
  padding-top: 6px;
  border-top: 1px solid rgba(154, 130, 90, 0.2);
}

@media (max-width: 520px) {
  .ab-roster-moves-strip {
    grid-template-columns: 1fr;
  }
}

.ab-roster-move-mini {
  padding: 4px 6px;
  border-radius: 6px;
  background: rgba(16, 14, 12, 0.65);
  border: 1px solid rgba(130, 110, 82, 0.25);
  border-left: 3px solid var(--ab-move-accent, #8f8578);
  display: flex;
  flex-direction: column;
  gap: 1px;
  text-align: left;
}

.ab-roster-move-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 4px;
  font-size: 11px;
  font-weight: 700;
  color: #efe4d2;
}

.ab-roster-move-desc {
  font-size: 9.5px;
  line-height: 1.25;
  color: #a99d8b;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.ab-roster-card {
  flex-direction: column;
  align-items: stretch;
}

.ab-roster-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  width: 100%;
}

.ab-roster-matchups {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-top: 3px;
}

.ab-pick-move-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(185px, 1fr));
  gap: 6px;
}

.ab-pick-move-card {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 6px 8px;
  border-radius: 7px;
  border: 1px solid rgba(122, 92, 50, 0.42);
  border-left: 3px solid var(--ab-move-accent, #d8a24c);
  background: rgba(34, 29, 23, 0.95);
  color: #e6dccb;
  text-align: left;
  cursor: pointer;
}

.ab-pick-move-card.ab-active {
  border-color: #d8a24c;
  border-left-color: var(--ab-move-accent, #8f8578);
  background: rgba(216, 162, 76, 0.18);
  color: #fff2d6;
}

.ab-pick-move-card:disabled {
  opacity: 0.42;
  cursor: not-allowed;
}

.ab-roster-grid {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.ab-roster-card {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 5px;
  min-height: 52px;
  padding: 9px 11px;
  border-radius: 9px;
  border: 1px solid rgba(122, 92, 50, 0.35);
  background: rgba(31, 27, 22, 0.92);
  color: #eae0d0;
  cursor: pointer;
  text-align: left;
  width: 100%;
  touch-action: manipulation;
}

.ab-roster-card.ab-selected {
  border-color: #d8a24c;
  background: rgba(216, 162, 76, 0.14);
}

.ab-roster-card:disabled {
  opacity: 0.48;
  cursor: not-allowed;
}

.ab-roster-slot-num {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: 1px solid rgba(169, 157, 139, 0.45);
  font-size: 12px;
  font-weight: 800;
  color: #a99d8b;
  flex-shrink: 0;
}

.ab-roster-card.ab-selected .ab-roster-slot-num {
  background: #d8a24c;
  border-color: #f4d69e;
  color: #16120e;
}

.ab-notice-banner {
  padding: 7px 10px;
  border-radius: 7px;
  background: rgba(216, 162, 76, 0.14);
  border: 1px solid rgba(216, 162, 76, 0.45);
  color: #f5dba5;
  font-size: 12px;
}

.ab-xp-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ab-xp-row {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 9px 11px;
  border-radius: 8px;
  background: rgba(31, 27, 22, 0.92);
  border: 1px solid rgba(122, 92, 50, 0.35);
}

.ab-xp-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.ab-levelup-chip {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 7px;
  border-radius: 999px;
  background: rgba(109, 168, 130, 0.24);
  border: 1px solid rgba(109, 168, 130, 0.7);
  color: #98ebb5;
  font-size: 11px;
  font-weight: 700;
}

.ab-xp-bar {
  height: 7px;
  border-radius: 999px;
  background: rgba(14, 12, 10, 0.85);
  overflow: hidden;
}

.ab-xp-bar-fill {
  height: 100%;
  background: linear-gradient(90deg, #b88234 0%, #e5b762 100%);
}

.ab-stat-deltas {
  font-size: 11.5px;
  color: #a8dfb9;
}

.ab-move-unlock {
  font-size: 11.5px;
  padding: 5px 8px;
  border-radius: 6px;
  background: rgba(216, 162, 76, 0.16);
  border: 1px solid rgba(216, 162, 76, 0.45);
  color: #f6ddb0;
}

.ab-roster-item {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.ab-loadout-toggle {
  align-self: flex-end;
  padding: 3px 9px;
  border-radius: 999px;
  border: 1px solid rgba(186, 142, 74, 0.45);
  background: rgba(31, 27, 22, 0.92);
  color: #e6c68a;
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
}

.ab-loadout-panel {
  padding: 8px 10px;
  border-radius: 8px;
  background: rgba(22, 19, 15, 0.96);
  border: 1px solid rgba(122, 92, 50, 0.4);
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.ab-loadout-section-title {
  font-size: 10.5px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #b7a893;
}

.ab-pill-row {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}

.ab-pick-pill {
  padding: 4px 8px;
  border-radius: 6px;
  border: 1px solid rgba(122, 92, 50, 0.45);
  background: rgba(36, 31, 25, 0.95);
  color: #e6dccb;
  font-size: 11.5px;
  cursor: pointer;
}

.ab-pick-pill.ab-active {
  border-color: #d8a24c;
  background: rgba(216, 162, 76, 0.24);
  color: #fff2d6;
  font-weight: 700;
}

.ab-pick-pill:disabled {
  opacity: 0.42;
  cursor: not-allowed;
}

.ab-status-telegraph {
  background: rgba(210, 74, 58, 0.28);
  border: 1px solid rgba(235, 108, 92, 0.85);
  color: #ffd5ce;
  font-weight: 800;
}

.ab-status-trinket {
  background: rgba(216, 162, 76, 0.2);
  border: 1px solid rgba(216, 162, 76, 0.65);
  color: #f7dfa9;
}
`;function Kd(){if(typeof document>"u"||document.getElementById(Ko))return;const i=document.createElement("style");i.id=Ko,i.textContent=jd,document.head.appendChild(i)}const Fn=Ts;function Zd(i,e,t=!1){const n=mt(i,"player"),r=mt(i,"enemy"),s=tn(i,"player",e);return[0,1,2].map(o=>{const l=n.abilities[o],c=e.getAbility(l),h=qo(i,n,r,c,e),u=n.cooldowns[o]??0,f=As(c)?h.effectiveness:"neutral",g=t||i.phase!=="AWAITING_ACTION"||!s.canUseAbility[o];return{slot:o,hotkey:String(o+1),ability:c,familyName:e.getFamilyDisplayName(c.family),effectiveness:f,accuracy:h.accuracy,cooldown:u,estimatedDamage:h.estimatedDamage,conditionMet:h.conditionMet,disabled:g,stunned:s.isStunned}})}function h_(i,e,t=!1){const n=mt(i,"player"),r=tn(i,"player",e),s=e.core.abilities.field_draught,a=s==null?void 0:s.effects.find(l=>l.kind==="heal"),o=Math.round(((a==null?void 0:a.healPct)??.35)*100);return{healAmount:Ho(n,e),healPctLabel:o,cooldown:n.healCooldown,stunned:r.isStunned,disabled:t||i.phase!=="AWAITING_ACTION"||!r.canHeal}}function Jd(i,e){return e.targetAlly?i.player.units.filter(We).length>1:!1}function Qd(i,e,t,n=3){const r=Math.max(1,Math.min(n,i.length)),s=c=>!t||c.hp>0,a=new Map;for(const c of i)a.set(c.unitId,c);const o=[],l=new Set;for(const c of e){if(o.length>=r)break;if(l.has(c))continue;const h=a.get(c);h&&s(h)&&(o.push(c),l.add(c))}if(o.length===0)for(const c of i){if(o.length>=r)break;!l.has(c.unitId)&&s(c)&&(o.push(c.unitId),l.add(c.unitId))}return o}function eu(i,e,t,n={}){const r=`Rd ${e} · `;switch(i.type){case"ROUND_START":return{round:i.round,text:`— Round ${i.round} (${i.firstSide==="player"?"Your":"Enemy"} initiative${i.speedTie?", tie-break":""}) —`,tone:"system"};case"ABILITY_USED":return{round:e,text:`${r}${i.unitName} uses ${i.abilityName}`,tone:"neutral"};case"DAMAGE":{const s=i.effectiveness==="strong"?" (Strong ▲)":i.effectiveness==="weak"?" (Weak ▼)":"",a=i.totalHits&&i.totalHits>1?` [${i.hitIndex??1}/${i.totalHits}]`:"",o=[];i.amplifiedByHowl&&o.push("2× Amp"),i.cappedByMagic&&o.push("Magic Cap"),i.reducedByBoss&&o.push("Boss DR"),i.reducedBySandstorm&&o.push("Squall DR");const l=o.length>0?` · ${o.join(", ")}`:"",c=i.sourceKind==="dot"?"DoT":i.sourceKind==="weather"?"Weather":i.sourceKind==="delayed"?"Delayed strike":"",h=c?`${c} → `:"→ ",u=n.bearingDuel&&i.targetSide==="enemy"?`loses ${i.amount} Bearing`:`takes ${i.amount} dmg`;return{round:e,text:`${r}${h}${i.targetName} ${u}${a}${s}${l}`,tone:i.effectiveness==="strong"?"strong":i.effectiveness==="weak"?"weak":"damage"}}case"HEAL":return{round:e,text:`${r}${i.unitName} restores +${i.amount} HP`,tone:"heal"};case"ATTACK_MISSED":return{round:e,text:i.reason==="deflected"?`${r}Attack deflected!`:`${r}Attack missed!`,tone:"neutral"};case"STATUS_APPLIED":return{round:e,text:`${r}${i.unitName} afflicted with ${i.statusName} (${i.duration} rd${i.duration===1?"":"s"})`,tone:"status"};case"STATUS_EXPIRED":return{round:e,text:`${r}${i.statusName} fades from ${i.unitName}`,tone:"neutral"};case"STATUS_IMMUNE":return{round:e,text:`${r}${i.unitName} resists ${i.statusId} (${i.reason})`,tone:"status"};case"WEATHER_CHANGED":{const s=t.getWeatherDisplayName(i.weatherId)||i.weatherName;return{round:e,text:`${r}Weather shifts to ${s} (${i.duration} rds)`,tone:"weather"}}case"WEATHER_EXPIRED":{const s=t.getWeatherDisplayName(i.weatherId)||i.weatherName;return{round:e,text:`${r}${s} clears`,tone:"weather"}}case"DELAYED_STRIKE_QUEUED":return{round:e,text:`${r}${i.abilityName} looms (${i.roundsRemaining} rd${i.roundsRemaining===1?"":"s"})`,tone:"status"};case"PASSIVE_TRIGGERED":return{round:e,text:`${r}${i.unitName} triggers ${Bo(i.passive)}${i.detail?` (${i.detail})`:""}`,tone:"status"};case"TRINKET_TRIGGERED":return{round:e,text:`${r}${i.trinketName} (${i.unitName}) — ${i.detail}`,tone:"status"};case"PHASE_CHANGED":return{round:e,text:`— ${i.banner} —`,tone:"ko"};case"TELEGRAPH_STARTED":return{round:e,text:`${r}⚠ ${i.unitName} charges ${i.label}!`,tone:"ko"};case"TELEGRAPH_CANCELLED":return{round:e,text:`${r}${i.unitName}'s ${i.label} interrupted (${i.reason})!`,tone:"status"};case"UNIT_SWAPPED":return{round:e,text:`${r}${i.side==="player"?"You send":"Foe sends"} in ${i.unitName}${i.forced?" (forced)":""}`,tone:"neutral"};case"TURN_PASSED":return{round:e,text:`${r}${i.unitName} passes the turn`,tone:"neutral"};case"TURN_SKIPPED":return{round:e,text:`${r}${i.unitName} is stunned and skips turn`,tone:"status"};case"UNIT_KO":return n.bearingDuel&&i.side==="enemy"?{round:e,text:`${r}${i.unitName} lowers their blade and yields.`,tone:"system"}:{round:e,text:`${r}${i.unitName} falls!`,tone:"ko"};case"OBJECTIVE_PROGRESS":return{round:e,text:`${r}${i.unitName} shattered! (${i.label}: ${i.broken} / ${i.total})`,tone:"system"};case"BATTLE_END":return{round:i.round,text:i.winner==="player"?"— Victory! —":"— Defeat —",tone:"system"};case"FORCED_SWAP_REQUIRED":return null}}function tu(i,e,t,n={}){const r=[];let s=e;for(let a=0;a<i.length;a++){const o=i[a];o.type==="ROUND_START"&&(s=o.round);const l=i[a+1];if(o.type==="ABILITY_USED"&&l&&l.type==="DAMAGE"&&l.sourceKind==="ability"&&(!l.totalHits||l.totalHits<=1)){const h=l.effectiveness==="strong"?" (Strong ▲)":l.effectiveness==="weak"?" (Weak ▼)":"",u=n.bearingDuel&&l.targetSide==="enemy"?"Bearing":"dmg";r.push({round:s,text:`Rd ${s} · ${o.unitName} uses ${o.abilityName} → ${l.amount} ${u}${h}`,tone:l.effectiveness==="strong"?"strong":l.effectiveness==="weak"?"weak":"damage"}),a+=1;continue}const c=eu(o,s,t,n);c&&r.push(c)}return r}const nu=["","I","II","III","IV","V","VI","VII","VIII"];function iu(i,e=!1){return e?null:nu[Tr(i)]||null}function ru(i){const e=nu[i];if(!e)return null;const t=i>=7?"master's":i>=5?"seasoned":i>=3?"steady":"small";return`Mastery Rank ${e} — a ${t} boost to Power and Speed`}const f_={humanoid:"Recovery: heals 4% HP when dealing damage",dragonkin:"Execution: +50% damage next round below 50% HP",flying:"Swiftness: +50% Speed above 50% HP",undead:"Damned: fights 1 extra round at 0 HP",critter:"Elusive: Immune to Stun & Root",magic:"Spellshield: single hits capped at 35% max HP",elemental:"Weatherproof: Immune to weather effects",beast:"Enrage: +25% damage below 50% HP",aquatic:"Purity: takes half damage from DoTs",mechanical:"Fail-Safe: revives once at 20% HP",brass_automaton:"Wound-Spring: revives once at 20% HP",harvest_born:"Reseeding: survives one lethal blow at 1 HP",hollowed_year:"Borrowed Time: slips time once below 50% HP",court_clockwork:"Chime-Wound: resists burst while wound",glass_frozen:"Brittle-Shell: fractures for bonus impact once cracked",unnamed_echo:"Borrowed Name: hits Mortal / Fae-Court foes hard",drag_wrought:"Undertow: its hits root the target for a round",wind_born:"Gust-Shell: halves the first hit it takes each round",sky_beast:"Thermal-Pack: +20% damage in any weather but the Becalm",assessor_clerk:"Lead-Stamped: -15% damage from debuffed attackers",ledger_construct:"Iron-Bound: -15% damage from direct hits (DoTs bypass)",chalk_echo:"Smudge: +15% damage vs debuffed targets"};function Zo(i,e){const t=[];i.priority>0&&t.push("Priority"),i.cooldown>0&&t.push(`CD ${i.cooldown}r`);for(const n of i.effects)if(n.kind==="setWeather"){const r=e.getWeatherDisplayName(n.weatherId)||n.weatherId;t.push(`Weather: ${r}`)}else if(n.kind==="heal")t.push("Heal");else if(n.kind==="deflect")t.push("Deflect");else if(n.kind==="dot")t.push("DoT");else if(n.kind==="hot")t.push("Regen");else if(n.kind==="cleanse")t.push("Cleanse");else if(n.kind==="dispel")t.push("Dispel");else if(n.kind==="multiHit")t.push(n.minHits===n.maxHits?`${n.maxHits}× Hits`:`${n.minHits}–${n.maxHits}× Hits`);else if(n.kind==="applyStatus"){const r=e.core.statuses[n.statusId];r!=null&&r.avoidsAllAttacks?t.push("Deflect"):r!=null&&r.preventsAbilities?t.push("Stun"):(r==null?void 0:r.kind)==="dot"?t.push("DoT"):(r==null?void 0:r.kind)==="hot"?t.push("Regen"):r&&t.push(r.name)}else n.kind==="delayedHit"&&t.push("Delayed Strike");return Array.from(new Set(t))}function su(i,e){return i.enemies.map(t=>{const n=e.getUnit(t.unitId),r=!!(n.isBoss||i.isBoss),s=new Set,a=new Set;for(const m of Zc){const p=Bt(m,n.family),S=e.getFamilyDisplayName(m);p==="strong"&&s.add(S),p==="weak"&&a.add(S)}const o=Fo[n.family],l=e.getFamilyDisplayName(o.strongAgainst),c=e.getFamilyDisplayName(o.weakAgainst),h=[];if(r){const m=Math.round((i.bossDamageReduction??0)*100);h.push(m>0?`Boss: -${m}% dmg taken · Resistant to Stun`:"Boss · Resistant to Stun")}t.invulnerable&&h.push("Unmoved: break objectives first"),t.isObjectiveTarget&&h.push("Objective Target: focus to progress victory");const u=f_[n.family];u&&h.push(u);const d=new Set,f=new Set;if(t.script)for(const m of t.script)m.action.type==="TELEGRAPH"&&m.action.abilityId?(d.add(m.action.abilityId),f.add(m.action.abilityId)):m.action.type==="ABILITY"&&m.action.abilityId&&f.add(m.action.abilityId);d.size>0&&h.push("Telegraphs heavy strike (bring Deflect or Swap-Brace)");for(const m of t.phases??[]){const p=m.purgeDebuffs?" (purges debuffs)":"",S=m.objectivesBrokenAtLeast;if(typeof S=="number"&&S>0){const x=i.objectiveLabel??"Objectives broken";h.push(`Phase Shift at ${x}: ${S}${p}`)}else h.push(`Phase Shift below ${m.hpBelowPct}% HP${p}`)}const _=Array.from(new Set([...n.abilities,...f])).map(m=>{const p=e.getAbility(m),S=Zo(p,e);return d.has(m)&&!S.includes("Telegraphed")&&S.unshift("Telegraphed"),{id:p.id,name:p.name,family:p.family,familyName:e.getFamilyDisplayName(p.family),tags:S,description:p.description}});return{unitId:n.id,name:n.name,level:t.level,family:n.family,familyName:e.getFamilyDisplayName(n.family),isBoss:r,weakToAttackFamilies:Array.from(s),resistsAttackFamilies:Array.from(a),dealsStrongTo:l,dealsWeakTo:c,traits:h,abilities:_}})}function Jo(i,e,t,n){const r=t.enemies.map(_=>n.getUnit(_.unitId)),s=t.enemies.some(_=>{var m;return!!((m=_.script)!=null&&m.some(p=>p.action.type==="TELEGRAPH"))}),a=r.some(_=>_.abilities.some(m=>n.getAbility(m).effects.some(p=>p.kind==="setWeather")));let o=0,l=!1,c=!1,h=!1;const u=e.map(_=>{const m=n.getAbility(_),p=As(m);let S="neutral";if(p&&r.length>0){const x=r.map(v=>Bt(m.family,v.family));x.includes("strong")?(S="strong",o++):x.every(v=>v==="weak")&&(S="weak")}for(const x of m.effects)if((x.kind==="heal"||x.kind==="hot")&&(c=!0),x.kind==="setWeather"&&(h=!0),x.kind==="deflect"&&(l=!0),x.kind==="applyStatus"){const v=n.core.statuses[x.statusId];v!=null&&v.avoidsAllAttacks&&(l=!0),(v==null?void 0:v.kind)==="hot"&&(c=!0)}return{id:m.id,name:m.name,family:m.family,familyName:n.getFamilyDisplayName(m.family),tags:Zo(m,n),description:m.description,effectiveness:p?S:void 0}}),d=[],f=r.some(_=>Bt(_.family,i)==="strong");return r.some(_=>Bt(_.family,i)==="weak")&&!f?d.push({label:"🛡 Resists Foe (-33%)",tone:"good"}):f&&d.push({label:"⚠ Vulnerable (+50%)",tone:"warn"}),o>0&&d.push({label:o>1?`▲ ${o} Strong Moves`:"▲ Strong Move",tone:"good"}),s&&l&&d.push({label:"✦ Counters Charge",tone:"good"}),a&&h&&d.push({label:"✦ Weather Counter",tone:"info"}),c&&d.push({label:"✚ Team Heal",tone:"info"}),{badges:d,moveSummaries:u}}const p_=350,m_=980,g_=1900,Ls=120,Bn={strong:"#62c786",weak:"#d96b5c",utility:"#6fb8d6",neutral:"#8f8578"};function Qo(i,e){return!e||i===void 0?Bn.utility:i==="strong"?Bn.strong:i==="weak"?Bn.weak:Bn.neutral}class au{constructor(e){P(this,"container");P(this,"pack");P(this,"callbacks");P(this,"root");P(this,"arenaBgImg");P(this,"arenaBgFade");P(this,"currentBackdropUrl","");P(this,"backdropFx");P(this,"backdropSwapTimer",null);P(this,"roundBadge");P(this,"weatherPill");P(this,"objectivePill");P(this,"inspectToggleBtn");P(this,"settingsToggleBtn");P(this,"playerFrame");P(this,"enemyFrame");P(this,"playerRibbon");P(this,"enemyRibbon");P(this,"ribbonState",{player:null,enemy:null});P(this,"ribbonTimers",{player:null,enemy:null});P(this,"lastActingSide",null);P(this,"stageSlot");P(this,"calloutsLayer");P(this,"logPopover");P(this,"logBody");P(this,"settingsPopover");P(this,"camGentleBtn");P(this,"camStaticBtn");P(this,"tooltipEl");P(this,"dockBanner");P(this,"dockBannerText");P(this,"passBtn");P(this,"abilityBtns");P(this,"swapBtn");P(this,"swapBackdrop");P(this,"swapTitle");P(this,"swapCloseBtn");P(this,"swapList");P(this,"teamOverlay");P(this,"resultOverlay");P(this,"cameraMode");P(this,"inspectMode",!1);P(this,"logOpen",!1);P(this,"settingsOpen",!1);P(this,"swapOpen",!1);P(this,"swapForced",!1);P(this,"allyTargetSlot",null);P(this,"inputLocked",!1);P(this,"disposed",!1);P(this,"currentState",null);P(this,"currentViewModels",[]);P(this,"logEntries",[]);P(this,"holdTimer",null);P(this,"suppressClickSlot",null);P(this,"calloutTimers",new Set);P(this,"onKeyDownBound");this.container=e.container,this.pack=e.pack,this.callbacks=e.callbacks??{},this.cameraMode=e.cameraMode??"gentle_pan",Kd(),this.root=C("div","ab-root");const t=C("div","ab-arena-bg");this.arenaBgImg=document.createElement("img"),this.arenaBgImg.className="ab-arena-bg-img",this.arenaBgImg.alt="",this.arenaBgImg.decoding="async",this.arenaBgFade=document.createElement("img"),this.arenaBgFade.className="ab-arena-bg-fade",this.arenaBgFade.alt="",this.arenaBgFade.decoding="async";const n=C("div","ab-arena-bg-vignette");t.append(this.arenaBgImg,this.arenaBgFade),this.backdropFx=new Yc(t),t.append(n);const r=C("header","ab-top-bar"),s=C("div","ab-header-grid"),a=C("div","ab-unit-col ab-col-player");this.playerFrame=C("div","ab-unit-frame ab-player"),this.playerFrame.setAttribute("role","button"),this.playerFrame.title="Tap to view full combat log",this.playerFrame.addEventListener("click",()=>this.toggleLog()),this.playerRibbon=C("div","ab-action-ribbon ab-ribbon-player is-empty"),this.playerRibbon.setAttribute("role","button"),this.playerRibbon.title="Tap to view full combat log",this.playerRibbon.addEventListener("click",()=>this.toggleLog()),a.append(this.playerFrame,this.playerRibbon);const o=C("div","ab-center-crest");this.roundBadge=C("span","ab-round-badge","Rd 1"),this.weatherPill=C("div","ab-weather-pill ab-hidden"),this.objectivePill=C("div","ab-objective-pill ab-hidden");const l=C("div","ab-crest-tools");this.inspectToggleBtn=St("ab-crest-btn","?","Toggle ability tooltip inspect mode"),this.settingsToggleBtn=St("ab-crest-btn","⚙","Battle settings"),this.inspectToggleBtn.addEventListener("click",()=>this.toggleInspectMode()),this.settingsToggleBtn.addEventListener("click",()=>this.toggleSettings()),l.append(this.inspectToggleBtn,this.settingsToggleBtn),o.append(this.roundBadge,this.weatherPill,this.objectivePill,l);const c=C("div","ab-unit-col ab-col-enemy");this.enemyFrame=C("div","ab-unit-frame ab-enemy"),this.enemyFrame.setAttribute("role","button"),this.enemyFrame.title="Tap to view full combat log",this.enemyFrame.addEventListener("click",()=>this.toggleLog()),this.enemyRibbon=C("div","ab-action-ribbon ab-ribbon-enemy is-empty"),this.enemyRibbon.setAttribute("role","button"),this.enemyRibbon.title="Tap to view full combat log",this.enemyRibbon.addEventListener("click",()=>this.toggleLog()),c.append(this.enemyFrame,this.enemyRibbon),s.append(a,o,c),r.append(s);const h=C("div","ab-stage-wrap");this.stageSlot=C("div","ab-stage-slot"),this.calloutsLayer=C("div","ab-callouts-layer"),this.logPopover=C("aside","ab-popover ab-hidden");const u=C("div","ab-popover-header");u.append(C("span","","Tactical Log"));const d=St("ab-icon-btn","✕","Close log");d.addEventListener("click",()=>this.setLogOpen(!1)),u.append(d),this.logBody=C("div","ab-log-body"),this.logPopover.append(u,this.logBody),this.settingsPopover=C("aside","ab-popover ab-hidden");const f=C("div","ab-popover-header");f.append(C("span","","Settings"));const g=St("ab-icon-btn","✕","Close settings");g.addEventListener("click",()=>this.setSettingsOpen(!1)),f.append(g);const _=C("div","ab-settings-body"),m=C("div","ab-setting-row");m.append(C("span","","Camera"));const p=C("div","ab-segmented");this.camGentleBtn=St("","Gentle Pan"),this.camStaticBtn=St("","Locked Static"),this.camGentleBtn.addEventListener("click",()=>this.handleCameraSelect("gentle_pan")),this.camStaticBtn.addEventListener("click",()=>this.handleCameraSelect("static")),p.append(this.camGentleBtn,this.camStaticBtn),m.append(p),_.append(m),this.settingsPopover.append(f,_),this.syncCameraButtons(),this.tooltipEl=C("div","ab-tooltip ab-hidden"),this.tooltipEl.setAttribute("role","tooltip"),this.swapBackdrop=C("div","ab-drawer-backdrop ab-hidden"),this.swapBackdrop.addEventListener("click",E=>{E.target===this.swapBackdrop&&!this.swapForced&&this.closeSwapDrawer()});const S=C("div","ab-drawer"),x=C("div","ab-drawer-header");this.swapTitle=C("div","ab-drawer-title","Swap Companion"),this.swapCloseBtn=St("ab-icon-btn","✕","Close swap drawer"),this.swapCloseBtn.addEventListener("click",()=>this.closeSwapDrawer()),x.append(this.swapTitle,this.swapCloseBtn),this.swapList=C("div","ab-swap-list"),S.append(x,this.swapList),this.swapBackdrop.append(S),h.append(this.calloutsLayer,this.logPopover,this.settingsPopover,this.tooltipEl,this.swapBackdrop);const v=C("footer","ab-dock");this.dockBanner=C("div","ab-dock-banner ab-hidden"),this.dockBannerText=C("span","","Active companion is stunned."),this.passBtn=St("ab-pass-btn","Pass Turn [P]"),this.passBtn.addEventListener("click",()=>{var E,M;this.inputLocked||(this.hideTooltip(),(M=(E=this.callbacks).onAction)==null||M.call(E,{type:"PASS"}))}),this.dockBanner.append(this.dockBannerText,this.passBtn);const T=C("div","ab-dock-grid"),A=this.createAbilityButton(0),R=this.createAbilityButton(1),U=this.createAbilityButton(2);this.abilityBtns=[A,R,U],this.swapBtn=St("ab-action-btn ab-swap-btn",""),this.swapBtn.addEventListener("click",()=>{!this.currentState||this.inputLocked||(this.hideTooltip(),this.openSwapDrawer(this.currentState,!1))}),T.append(A,R,U,this.swapBtn),v.append(this.dockBanner,T),this.teamOverlay=C("div","ab-overlay ab-hidden"),this.resultOverlay=C("div","ab-overlay ab-hidden"),this.root.append(t,this.stageSlot,r,h,v,this.teamOverlay,this.resultOverlay),this.container.appendChild(this.root),this.onKeyDownBound=E=>this.handleKeyDown(E),typeof window<"u"&&window.addEventListener("keydown",this.onKeyDownBound)}getStageContainer(){return this.stageSlot}setArenaBackdrop(e){if(!(this.disposed||!e||e===this.currentBackdropUrl)){if(this.backdropFx.setBackdrop(e),!this.currentBackdropUrl){this.currentBackdropUrl=e,this.arenaBgImg.onload=()=>{this.arenaBgImg.classList.add("is-loaded")},this.arenaBgImg.src=e,this.arenaBgImg.complete&&this.arenaBgImg.classList.add("is-loaded");return}this.backdropSwapTimer!==null&&(clearTimeout(this.backdropSwapTimer),this.backdropSwapTimer=null),this.currentBackdropUrl=e,this.arenaBgFade.classList.remove("is-visible"),this.arenaBgFade.onload=()=>{this.disposed||(this.arenaBgFade.classList.add("is-visible"),this.backdropSwapTimer=setTimeout(()=>{this.disposed||(this.arenaBgImg.src=e,this.arenaBgImg.classList.add("is-loaded"),this.arenaBgFade.classList.remove("is-visible"),this.backdropSwapTimer=null)},460))},this.arenaBgFade.src=e}}setBackdropParallax(e){if(this.disposed)return;const n=`translate3d(${Math.max(-18,Math.min(18,-e*14)).toFixed(1)}px, 0, 0)`;this.backdropFx.setTransform(n),this.arenaBgImg.style.transform=n,this.arenaBgFade.style.transform=n}renderBattle(e,t=!1){var n;this.disposed||(this.currentState=e,this.inputLocked=t,t||this.backdropFx.setWeather(((n=e.weather)==null?void 0:n.id)??null),this.roundBadge.textContent=`Rd ${e.round}`,this.renderWeatherPill(e),e.objectiveCount>0?(this.objectivePill.textContent=`${e.objectiveLabel}: ${e.objectivesBroken} / ${e.objectiveCount}`,this.objectivePill.classList.remove("ab-hidden")):this.objectivePill.classList.add("ab-hidden"),this.renderUnitFrame(this.playerFrame,e.player,!1),this.renderUnitFrame(this.enemyFrame,e.enemy,!0,e.bearingDuel),this.markFirstStriker(e),this.renderDock(e,t),e.phase==="AWAITING_FORCED_SWAP"&&!t?this.openSwapDrawer(e,!0):this.swapOpen&&!this.swapForced&&(this.allyTargetSlot!==null?this.populateAllyTargetDrawer(e,this.allyTargetSlot):this.populateSwapDrawer(e)))}appendLogEvents(e,t){var r;if(this.disposed)return;const n=tu(e,t,this.pack,{bearingDuel:(r=this.currentState)==null?void 0:r.bearingDuel});if(n.length!==0){for(const s of n)this.logEntries.push(s);this.logEntries.length>Ls&&(this.logEntries=this.logEntries.slice(-Ls)),this.renderLogBody()}}appendLogEntry(e){this.disposed||(this.logEntries.push(e),this.logEntries.length>Ls&&(this.logEntries=this.logEntries.slice(-Ls)),this.renderLogBody())}clearLog(){this.logEntries=[],this.logBody.textContent="",this.clearActionRibbons()}handleLiveEvent(e){var n,r;if(this.disposed)return;const t=!!((n=this.currentState)!=null&&n.bearingDuel);switch(e.type){case"WEATHER_CHANGED":case"WEATHER_EXPIRED":this.backdropFx.setWeather(e.type==="WEATHER_CHANGED"?e.weatherId:null);break;case"ROUND_START":this.lastActingSide=null,this.settleRibbon("player"),this.settleRibbon("enemy");return;case"ABILITY_USED":{this.lastActingSide=e.side;const a=e.style==="spell"||e.style==="buff"?"✦":"⚔";this.updateRibbon(e.side,{title:`${a} ${e.abilityName}`,outcome:"",details:[],accent:Fn[e.family]??"#d8a24c",tone:"neutral",abilityId:e.abilityId,totalDamage:0,hitCount:0});return}case"DAMAGE":{const s=e.effectiveness==="strong"?"Strong ▲":e.effectiveness==="weak"?"Weak ▼":"",a=[];e.amplifiedByHowl&&a.push("2× Amp"),e.cappedByMagic&&a.push("Magic Cap"),e.reducedByBoss&&a.push("Boss DR"),e.reducedBySandstorm&&a.push("Squall DR");const o=e.effectiveness==="strong"?"strong":e.effectiveness==="weak"?"weak":"damage",l=t&&e.targetSide==="enemy"?"Bearing":"dmg";if(e.sourceKind==="ability"&&((r=this.ribbonState[e.sourceSide])==null?void 0:r.abilityId)===e.abilityId){const g=this.ribbonState[e.sourceSide],_=(g.totalDamage??0)+e.amount,m=(g.hitCount??0)+1,p=e.totalHits&&e.totalHits>1?` (${m} hits)`:"",S=[`→ ${_} ${l}${p}`];s&&S.push(s);const x=[...g.details];for(const v of a)x.includes(v)||x.push(v);this.updateRibbon(e.sourceSide,{...g,outcome:S.join(" · "),details:x,tone:o,totalDamage:_,hitCount:m});return}const c=e.sourceKind==="delayed"?e.sourceSide:e.targetSide,h=e.sourceKind==="dot"?`🔥 DoT -${e.amount} ${l}`:e.sourceKind==="weather"?`❄ Weather -${e.amount} ${l}`:`⚔ Delayed -${e.amount} ${l}`,u=this.ribbonState[c];if(u&&u.abilityId&&e.sourceKind!=="delayed"){const g=u.details.includes(h)?u.details:[...u.details,h];this.updateRibbon(c,{...u,details:g});return}const d=e.sourceKind==="dot"?"🔥 DoT":e.sourceKind==="weather"?"❄ Weather":"⚔ Delayed Strike",f=[`→ ${e.amount} ${l}`];s&&f.push(s),this.updateRibbon(c,{title:d,outcome:f.join(" · "),details:a,accent:e.sourceKind==="weather"?"#88c2d8":"#d96b5c",tone:o});return}case"ATTACK_MISSED":{const s=this.ribbonState[e.attackerSide],a=e.reason==="deflected"?"→ Deflected!":"→ Missed!";s&&s.abilityId===e.abilityId?this.updateRibbon(e.attackerSide,{...s,outcome:a,tone:"status"}):this.updateRibbon(e.attackerSide,{title:"⚔ Strike",outcome:a,details:[],accent:"#a99d8b",tone:"status"});return}case"HEAL":{const s=this.ribbonState[e.side];if(e.sourceKind==="ability"&&s&&s.abilityId===e.abilityId){this.updateRibbon(e.side,{...s,outcome:s.outcome?`${s.outcome} · +${e.amount} HP`:`→ +${e.amount} HP`,tone:"heal"});return}if((e.sourceKind==="passive"||e.sourceKind==="hot")&&s&&s.abilityId){const o=e.sourceKind==="passive"?`★ Recovery +${e.amount} HP`:`✦ Regen +${e.amount} HP`,l=s.details.includes(o)?s.details:[...s.details,o];this.updateRibbon(e.side,{...s,details:l});return}const a=e.sourceKind==="passive"?"★ Recovery":e.sourceKind==="hot"?"✦ Regen":"✦ Field Draught";this.updateRibbon(e.side,{title:a,outcome:`→ +${e.amount} HP`,details:[],accent:"#6da882",tone:"heal"});return}case"STATUS_APPLIED":{const s=`${e.statusName} ${e.duration}r`,a=this.lastActingSide;if(a&&this.ribbonState[a]){const o=this.ribbonState[a];if(!o.outcome)this.updateRibbon(a,{...o,outcome:`→ ${s}`,tone:"status"});else{const l=o.details.includes(s)?o.details:[...o.details,s];this.updateRibbon(a,{...o,details:l})}return}this.updateRibbon(e.side,{title:"✦ Status",outcome:`→ ${s}`,details:[],accent:"#d8a24c",tone:"status"});return}case"STATUS_IMMUNE":{const s=this.lastActingSide;if(s&&this.ribbonState[s]){const a=this.ribbonState[s],o=`Immune (${e.reason.replace(/_/g," ")})`,l=a.details.includes(o)?a.details:[...a.details,o];this.updateRibbon(s,{...a,details:l})}return}case"WEATHER_CHANGED":{const s=this.pack.getWeatherDisplayName(e.weatherId)||e.weatherName,a=`${s} (${e.duration}r)`,o=this.ribbonState[e.sourceSide];if(o&&o.abilityId&&this.lastActingSide===e.sourceSide){if(!o.outcome)this.updateRibbon(e.sourceSide,{...o,outcome:`→ ${a}`,tone:"weather"});else{const l=`❄ ${a}`,c=o.details.includes(l)?o.details:[...o.details,l];this.updateRibbon(e.sourceSide,{...o,details:c})}return}this.updateRibbon(e.sourceSide,{title:`❄ ${s}`,outcome:`→ ${e.duration} rounds`,details:[],accent:"#88c2d8",tone:"weather"});return}case"TELEGRAPH_STARTED":this.updateRibbon(e.side,{title:"⚠ Charging",outcome:e.label,details:[],accent:"#e86c5c",tone:"telegraph"});return;case"TELEGRAPH_CANCELLED":this.updateRibbon(e.side,{title:"✕ Interrupted",outcome:"Stun broke charge!",details:[],accent:"#d8a24c",tone:"status"});return;case"PHASE_CHANGED":this.updateRibbon(e.side,{title:"✦ Phase Shift",outcome:e.banner,details:[],accent:"#e5b762",tone:"telegraph"});return;case"UNIT_SWAPPED":this.lastActingSide=e.side,this.updateRibbon(e.side,{title:"⇄ Swap",outcome:`Sent out ${e.unitName}`,details:[],accent:"#c8b07a",tone:"neutral"});return;case"PASSIVE_TRIGGERED":{if(e.passive==="humanoid_recovery")return;const s=`★ ${e.detail||e.passive.replace(/_/g," ")}`,a=this.ribbonState[e.side];if(a&&a.abilityId){const o=a.details.includes(s)?a.details:[...a.details,s];this.updateRibbon(e.side,{...a,details:o})}else this.updateRibbon(e.side,{title:s,outcome:"",details:[],accent:"#c49cf0",tone:"status"});return}case"TRINKET_TRIGGERED":{const s=`◆ ${e.trinketName}`,a=this.ribbonState[e.side];if(a){const o=a.details.includes(s)?a.details:[...a.details,s];this.updateRibbon(e.side,{...a,details:o})}return}case"TURN_PASSED":this.lastActingSide=e.side,this.updateRibbon(e.side,{title:"⏳ Pass",outcome:"Held stance",details:[],accent:"#9a8f80",tone:"neutral"});return;case"TURN_SKIPPED":this.lastActingSide=e.side,this.updateRibbon(e.side,{title:"⚡ Stunned",outcome:"Turn skipped",details:[],accent:"#d8a24c",tone:"status"});return;case"UNIT_KO":this.updateRibbon(e.side,{title:"✕ Fallen",outcome:`${e.unitName} knocked out`,details:[],accent:"#d96b5c",tone:"ko"});return;case"OBJECTIVE_PROGRESS":this.updateRibbon("enemy",{title:"✦ Objective",outcome:`${e.label}: ${e.broken} / ${e.total}`,details:[],accent:"#f3d88b",tone:"status"});return;default:return}}showCallout(e){if(this.disposed)return;const t=C("div",`ab-callout ab-side-${e.side} ab-callout-${e.kind}`,e.text);this.calloutsLayer.appendChild(t);const n=setTimeout(()=>{this.calloutTimers.delete(n),t.remove()},m_);this.calloutTimers.add(n)}showTeamSelect(e){if(this.disposed)return;const t=e.maxSquadSize??3;let n=Qd(e.roster,e.lastSquadIds,e.hardMode,t);const r=e.unlockedTrinkets??[];let s=null,a=null;const o=new Map,l=new Map;for(const h of e.roster){const u=e.pack.getUnit(h.unitId),d=h.loadout??u.abilities;o.set(h.unitId,[d[0],d[1],d[2]]),l.set(h.unitId,h.trinketId??null)}const c=()=>{var M,L;const h=this.teamOverlay.querySelector(".ab-modal-body"),u=h?h.scrollTop:0;this.teamOverlay.textContent="";const d=C("div","ab-modal"),f=C("div","ab-modal-header");f.append(C("div","ab-modal-kicker",e.hardMode?"Team Select · Hard Mode":"Team Select"),C("div","ab-modal-title",e.encounter.title));const g=C("div","ab-modal-body"),_=C("div","ab-intel-section");_.append(C("div","ab-section-label","Encounter Intel · Resistances & Enemy Moves"));const m=su(e.encounter,e.pack);for(const k of m){const z=C("div","ab-intel-card");z.style.setProperty("--ab-intel-accent",Fn[k.family]??"#d96b5c");const K=C("div","ab-intel-head"),J=C("div","ab-intel-name"),Y=C("span","ab-family-dot");Y.style.backgroundColor=Fn[k.family]??"#d8a24c",J.append(Y,document.createTextNode(k.name)),k.isBoss&&J.append(C("span","ab-boss-tag","Boss")),K.append(J,C("span","ab-unit-level",`Lv ${k.level} · ${k.familyName}`)),z.append(K);const W=C("div","ab-intel-pills");k.weakToAttackFamilies.length>0&&W.append(C("span","ab-intel-pill ab-intel-pill-good",`Weak vs: ${k.weakToAttackFamilies.join(", ")} (+50%)`)),k.resistsAttackFamilies.length>0&&W.append(C("span","ab-intel-pill ab-intel-pill-warn",`Resists: ${k.resistsAttackFamilies.join(", ")} (-33%)`)),W.append(C("span","ab-intel-pill ab-intel-pill-info",`Attacks: Strong vs ${k.dealsStrongTo} · Weak vs ${k.dealsWeakTo}`));for(const B of k.traits)W.append(C("span","ab-intel-pill ab-intel-pill-trait",B));if(z.append(W),k.abilities.length>0){const B=C("div","ab-intel-moves");for(const se of k.abilities){const ce=C("div","ab-intel-move"),ve=C("div","ab-intel-move-head"),Be=C("span","ab-family-dot");Be.style.backgroundColor=Fn[se.family]??"#d8a24c",ve.append(Be,C("span","",se.name));for(const Je of se.tags)ve.append(C("span",Je==="Telegraphed"?"ab-badge ab-badge-stunned":"ab-badge ab-badge-acc",Je));ce.append(ve,C("div","ab-intel-move-desc",se.description)),B.append(ce)}z.append(B)}_.append(z)}g.append(_),e.autoRallied&&g.append(C("div","ab-notice-banner","All companions were Downed — rallied your squad at 1 HP to prevent soft-lock.")),g.append(C("div","ab-section-label",`Your Squad & Loadout (Pick up to ${t} · Slot 1 Leads First)`));const p=C("div","ab-color-key"),S=[[Bn.strong,"Strong (+50%)"],[Bn.utility,"Utility / Ward / Heal"],[Bn.neutral,"Neutral"],[Bn.weak,"Resisted (-33%)"]];for(const[k,z]of S){const K=C("span","ab-key-item"),J=C("span","ab-key-swatch");J.style.backgroundColor=k,K.append(J,document.createTextNode(z)),p.append(K)}g.append(p);const x=C("div","ab-roster-grid");for(const k of e.roster){const z=e.hardMode&&k.hp<=0,K=n.indexOf(k.unitId),J=K>=0,Y=e.pack.getUnit(k.unitId),W=Y.abilityPool??Y.abilities.map($e=>({id:$e,unlockLevel:1})),B=new Set(k.unlockedAbilities??W.filter($e=>$e.unlockLevel<=k.level).map($e=>$e.id)),se=o.get(k.unitId)??[...Y.abilities],ce=l.get(k.unitId)??null,ve=B.size>3||r.length>0,Be=Jo(k.family,se,e.encounter,e.pack),Je=C("div","ab-roster-item"),ee=St(`ab-roster-card${J?" ab-selected":""}`,"");ee.disabled=z;const le=C("div","ab-roster-card-top"),xe=C("div","");xe.style.display="flex",xe.style.alignItems="center",xe.style.gap="9px",xe.style.minWidth="0";const he=C("span","ab-roster-slot-num",J?String(K+1):""),Le=C("div","");Le.style.minWidth="0";const et=C("div","ab-intel-move-head");et.append(C("span","ab-unit-name",k.name)),K===0?et.append(C("span","ab-lead-badge","★ Leads First")):K>0&&et.append(C("span","ab-reserve-badge",`Reserve #${K+1}`));const Ne=C("div","ab-unit-subrow"),bt=C("span","ab-family-tag"),gt=C("span","ab-family-dot");if(gt.style.backgroundColor=Fn[k.family]??"#d8a24c",bt.append(gt,document.createTextNode(`${e.pack.getFamilyDisplayName(k.family)} · Lv ${k.level}`)),Ne.append(bt),ce){const $e=e.pack.getTrinket(ce),Ie=C("span","ab-status-pill ab-status-trinket",$e?`◆ ${$e.name} (${$e.shortEffect})`:ce);Ie.title=($e==null?void 0:$e.description)??ce,Ne.append(Ie)}if(Le.append(et,Ne),Be.badges.length>0){const $e=C("div","ab-roster-matchups");for(const Ie of Be.badges)$e.append(C("span",`ab-intel-pill ab-intel-pill-${Ie.tone}`,Ie.label));Le.append($e)}xe.append(he,Le);const je=C("div","");if(je.style.textAlign="right",je.style.flexShrink="0",z)je.append(C("span","ab-badge ab-badge-stunned","Downed · 0 HP"));else{const $e=e.hardMode?k.hp:k.maxHp;je.append(C("div","ab-unit-level",`${$e} / ${k.maxHp} HP`))}le.append(xe,je);const I=C("div","ab-roster-moves-strip");for(const $e of Be.moveSummaries){const Ie=C("div","ab-roster-move-mini");Ie.style.setProperty("--ab-move-accent",Qo($e.effectiveness,$e.effectiveness!==void 0));const Oe=C("div","ab-roster-move-title");Oe.append(C("span","",$e.name)),$e.effectiveness==="strong"?Oe.append(C("span","ab-badge ab-badge-strong","Strong ▲")):$e.effectiveness==="weak"&&Oe.append(C("span","ab-badge ab-badge-weak","Weak ▼")),Ie.append(Oe,C("div","ab-roster-move-desc",$e.description)),I.append(Ie)}if(ee.append(le,I),ee.addEventListener("click",()=>{z||(J?n=n.filter($e=>$e!==k.unitId):n.length<t&&(n=[...n,k.unitId]),c())}),Je.append(ee),ve||K>0){const $e=C("div","ab-roster-toolbar");if(K>0){const Ie=St("ab-make-lead-btn","★ Make Lead");Ie.addEventListener("click",()=>{n=[k.unitId,...n.filter(Oe=>Oe!==k.unitId)],a=`${k.name} will lead first.`,c()}),$e.append(Ie)}if(ve){const Ie=s===k.unitId,Oe=St("ab-loadout-toggle",Ie?"Hide Moves & Trinket ▲":"Customize Moves & Trinket ▼");Oe.addEventListener("click",()=>{s=Ie?null:k.unitId,c()}),$e.append(Oe)}if(Je.append($e),ve&&s===k.unitId){const Ie=C("div","ab-loadout-panel");Ie.append(C("div","ab-loadout-section-title","Active Moves (Tap to equip 3)"));const Oe=C("div","ab-pick-move-list"),Pe=Jo(k.family,W.map(Qe=>Qe.id),e.encounter,e.pack).moveSummaries;if(W.forEach((Qe,Re)=>{const w=e.pack.getAbility(Qe.id),b=Pe[Re],O=B.has(Qe.id),te=se.includes(Qe.id),ne=St(`ab-pick-move-card${te?" ab-active":""}`,"");ne.style.setProperty("--ab-move-accent",Qo(b.effectiveness,b.effectiveness!==void 0)),ne.disabled=!O;const Q=C("div","ab-intel-move-head");Q.append(C("span","",O?w.name:`${w.name} (Lv ${Qe.unlockLevel})`)),b.effectiveness==="strong"?Q.append(C("span","ab-badge ab-badge-strong","Strong ▲")):b.effectiveness==="weak"&&Q.append(C("span","ab-badge ab-badge-weak","Weak ▼"));for(const fe of b.tags)Q.append(C("span","ab-badge ab-badge-acc",fe));ne.append(Q,C("div","ab-intel-move-desc",w.description)),ne.addEventListener("click",()=>{var de,pe;if(!O)return;const fe=Do(se,Qe.id);fe&&(o.set(k.unitId,fe),(pe=(de=this.callbacks).onLoadoutChange)==null||pe.call(de,k.unitId,fe),a=`${k.name} equipped ${w.name}.`,c())}),Oe.append(ne)}),Ie.append(Oe),r.length>0){Ie.append(C("div","ab-loadout-section-title","Field Trinket · Passive Bonus (Active automatically while worn — 1 per companion)"));const Qe=C("div","ab-pick-move-list"),Re=St(`ab-pick-move-card${ce===null?" ab-active":""}`,"");Re.style.setProperty("--ab-move-accent",Bn.neutral),Re.append(C("div","ab-intel-move-head","No Trinket"),C("div","ab-intel-move-desc","Leave this companion's passive trinket slot empty.")),Re.addEventListener("click",()=>{var w,b;l.set(k.unitId,null),(b=(w=this.callbacks).onTrinketEquip)==null||b.call(w,k.unitId,null),a=`${k.name} unequipped trinket.`,c()}),Qe.append(Re);for(const w of r){const b=e.pack.getTrinket(w),O=ce===w;let te=null;for(const[fe,de]of l.entries())if(fe!==k.unitId&&de===w){te=((M=e.pack.book.units[fe])==null?void 0:M.name)??((L=e.roster.find(pe=>pe.unitId===fe))==null?void 0:L.name)??fe;break}const ne=St(`ab-pick-move-card${O?" ab-active":""}`,"");ne.style.setProperty("--ab-move-accent","#d8a24c"),ne.title=(b==null?void 0:b.description)??w;const Q=C("div","ab-intel-move-head");Q.append(C("span","",(b==null?void 0:b.name)??w),C("span","ab-badge ab-badge-bonus","Passive")),te&&Q.append(C("span","ab-badge ab-badge-cd",`On ${te}`)),ne.append(Q,C("div","ab-intel-move-desc",(b==null?void 0:b.description)??(b==null?void 0:b.shortEffect)??"")),ne.addEventListener("click",()=>{var de,pe,tt;const fe=(pe=(de=this.callbacks).onTrinketEquip)==null?void 0:pe.call(de,k.unitId,w);for(const[ae,ye]of l.entries())ae!==k.unitId&&ye===w&&l.set(ae,null);if(l.set(k.unitId,w),fe!=null&&fe.movedFromUnitId){const ae=((tt=e.pack.book.units[fe.movedFromUnitId])==null?void 0:tt.name)??fe.movedFromUnitId;a=`Moved ${(b==null?void 0:b.name)??w} from ${ae}.`}else a=`${k.name} equipped ${(b==null?void 0:b.name)??w}.`;c()}),Qe.append(ne)}Ie.append(Qe)}Je.append(Ie)}}x.append(Je)}g.append(x);const v=C("div","ab-modal-footer"),T=C("div","ab-footer-lead"),A=n.map(k=>{var z;return((z=e.roster.find(K=>K.unitId===k))==null?void 0:z.name)??k});A.length>0?T.append(C("div","ab-footer-lead-main",`★ Leads First: ${A[0]}`),C("div","ab-footer-lead-sub",a||(A.length>1?`Reserves: ${A.slice(1).join(", ")}`:"No reserves selected"))):T.append(C("div","ab-footer-lead-main","Select at least 1 companion to lead"));const R=C("div","ab-footer-actions"),U=C("span","ab-round-badge",`${n.length} / ${t}`),E=St("ab-btn-primary","Start Battle");E.disabled=n.length===0,E.addEventListener("click",()=>{var k,z;n.length!==0&&(this.hideTeamSelect(),(z=(k=this.callbacks).onTeamConfirm)==null||z.call(k,[...n]))}),R.append(U,E),v.append(T,R),d.append(f,g,v),this.teamOverlay.append(d),u>0&&(g.scrollTop=u)};c(),this.teamOverlay.classList.remove("ab-hidden")}hideTeamSelect(){this.teamOverlay.classList.add("ab-hidden"),this.teamOverlay.textContent=""}openSwapDrawer(e,t=!1){this.disposed||(this.currentState=e,this.allyTargetSlot=null,this.swapOpen=!0,this.swapForced=t,this.swapTitle.textContent=t?"Choose Next Companion":"Swap Companion (Braced 50% DR)",this.swapCloseBtn.style.display=t?"none":"",this.populateSwapDrawer(e),this.swapBackdrop.classList.remove("ab-hidden"))}openAllyTargetDrawer(e,t,n){this.disposed||(this.currentState=e,this.allyTargetSlot=t,this.swapOpen=!0,this.swapForced=!1,this.swapTitle.textContent=`${n} — Choose Ally`,this.swapCloseBtn.style.display="",this.populateAllyTargetDrawer(e,t),this.swapBackdrop.classList.remove("ab-hidden"))}closeSwapDrawer(){this.swapForced||(this.swapOpen=!1,this.allyTargetSlot=null,this.swapBackdrop.classList.add("ab-hidden"))}showVictory(e,t){if(this.disposed)return;this.swapForced=!1,this.closeSwapDrawer(),this.hideTooltip(),this.resultOverlay.textContent="";const n=C("div","ab-modal"),r=C("div","ab-modal-header");r.append(C("div","ab-modal-kicker",e.bearingDuel?"Formal Yield":"Victory"),C("div","ab-modal-title",e.encounterTitle));const s=C("div","ab-modal-body"),a=C("div","ab-xp-list");for(const c of t){const h=e.player.units.find(x=>x.unitId===c.unitId),u=(h==null?void 0:h.name)??this.pack.getUnit(c.unitId).name,d=C("div","ab-xp-row"),f=C("div","ab-xp-top");f.append(C("span","ab-unit-name",u));const g=C("div","");g.style.display="flex",g.style.alignItems="center",g.style.gap="6px",g.append(C("span","ab-unit-level",`+${c.xpGained} XP`)),c.leveledUp?g.append(C("span","ab-levelup-chip",`Lv ${c.oldLevel} → Lv ${c.newLevel}`)):g.append(C("span","ab-round-badge",`Lv ${c.newLevel}`)),f.append(g),d.append(f);const _=Ar(c.newLevel,this.pack.getLevelCap()),m=_>0?Math.min(100,Math.round(c.newXp/_*100)):100,p=C("div","ab-xp-bar"),S=C("div","ab-xp-bar-fill");if(S.style.width=`${m}%`,p.append(S),d.append(p),c.leveledUp){const x=c.newStats.maxHp-c.oldStats.maxHp,v=c.newStats.power-c.oldStats.power,T=c.newStats.speed-c.oldStats.speed;d.append(C("div","ab-stat-deltas",`Level Up! +${x} HP · +${v} Power · +${T} Speed`))}if(c.unlockedAbilityIds&&c.unlockedAbilityIds.length>0)for(const x of c.unlockedAbilityIds){const v=this.pack.core.abilities[x];v&&d.append(C("div","ab-move-unlock",`New Move Unlocked: ${v.name} — ${v.description}`))}a.append(d)}s.append(a);const o=C("div","ab-modal-footer"),l=St("ab-btn-primary","Continue");l.addEventListener("click",()=>{var c,h;this.hideResultOverlay(),(h=(c=this.callbacks).onVictoryContinue)==null||h.call(c)}),o.append(l),n.append(r,s,o),this.resultOverlay.append(n),this.resultOverlay.classList.remove("ab-hidden")}showDefeat(e){if(this.disposed)return;this.swapForced=!1,this.closeSwapDrawer(),this.hideTooltip(),this.resultOverlay.textContent="";const t=C("div","ab-modal"),n=C("div","ab-modal-header");n.append(C("div","ab-modal-kicker","Defeat"),C("div","ab-modal-title",e.encounterTitle));const r=C("div","ab-modal-body");r.append(C("div","",e.bearingDuel?"Your squad can stand no longer. The Trial is decided; the tale goes on.":e.noRetry?"Your squad can stand no longer. This fight can't be retried; the story goes on.":"Your squad has fallen. Retry this encounter from Turn 1 or continue on."));const s=C("div","ab-modal-footer"),a=St("ab-btn-secondary","Retry Battle");a.addEventListener("click",()=>{var l,c;this.hideResultOverlay(),(c=(l=this.callbacks).onDefeatRetry)==null||c.call(l)});const o=St("ab-btn-primary","Continue");o.addEventListener("click",()=>{var l,c;this.hideResultOverlay(),(c=(l=this.callbacks).onDefeatContinue)==null||c.call(l)}),e.bearingDuel||e.noRetry?s.append(o):s.append(a,o),t.append(n,r,s),this.resultOverlay.append(t),this.resultOverlay.classList.remove("ab-hidden")}hideResultOverlay(){this.resultOverlay.classList.add("ab-hidden"),this.resultOverlay.textContent=""}setCameraMode(e){this.cameraMode=e,this.syncCameraButtons()}dispose(){if(!this.disposed){this.disposed=!0,this.backdropFx.dispose(),this.holdTimer&&(clearTimeout(this.holdTimer),this.holdTimer=null),this.backdropSwapTimer!==null&&(clearTimeout(this.backdropSwapTimer),this.backdropSwapTimer=null);for(const e of this.calloutTimers)clearTimeout(e);this.calloutTimers.clear();for(const e of["player","enemy"])this.ribbonTimers[e]&&(clearTimeout(this.ribbonTimers[e]),this.ribbonTimers[e]=null);typeof window<"u"&&window.removeEventListener("keydown",this.onKeyDownBound),this.root.remove()}}renderWeatherPill(e){if(!e.weather){this.weatherPill.classList.add("ab-hidden"),this.weatherPill.textContent="";return}const t=this.pack.core.weathers[e.weather.id],n=this.pack.getWeatherDisplayName(e.weather.id)||e.weather.name;this.weatherPill.textContent="",this.weatherPill.append(C("span","",n),C("span","ab-weather-turns",`${e.weather.roundsRemaining}r`)),this.weatherPill.title=(t==null?void 0:t.description)??n,this.weatherPill.classList.remove("ab-hidden")}markFirstStriker(e){var o;const t=l=>{const c=l.units[l.activeIndex];return c&&c.hp>0?sr(c,e.round,this.pack):0},n=t(e.player),r=t(e.enemy);if(n<=0||r<=0)return;const s=C("span","ab-first-tag",n===r?"⚡ Speed tie":"⚡ Strikes first");s.title=`Speed ${n} vs ${r}. Quick moves and swaps can still jump the queue.`,(o=(n>=r?this.playerFrame:this.enemyFrame).querySelector(".ab-unit-subrow"))==null||o.append(s)}renderUnitFrame(e,t,n,r=!1){const s=t.units[t.activeIndex];if(e.textContent="",!s)return;const a=C("div","ab-unit-header"),o=C("div","");o.style.display="flex",o.style.alignItems="center",o.style.gap="5px",o.style.minWidth="0",n&&(o.style.flexDirection="row-reverse"),o.append(C("span","ab-unit-name",s.name)),s.isBoss&&o.append(C("span","ab-boss-tag","Boss"));const l=iu(s.level,n);if(l){const S=C("span","ab-mastery-badge",l);S.title=ru(Tr(s.level))??`Mastery Rank ${l}`,o.append(S)}a.append(o,C("span","ab-unit-level",`Lv ${s.level}`));const c=C("div","ab-unit-subrow"),h=C("span","ab-family-tag"),u=C("span","ab-family-dot");u.style.backgroundColor=Fn[s.family]??"#d8a24c",h.append(u,document.createTextNode(this.pack.getFamilyDisplayName(s.family)));const d=C("span","ab-inline-statuses");if(s.pendingTelegraph){const S=C("span","ab-status-pill ab-status-telegraph","⚠ Charging");S.title=`${s.pendingTelegraph.label} — Deflect, Swap-Brace, or Stun to counter!`,d.append(S)}if(this.inspectMode&&s.trinketId){const S=this.pack.getTrinket(s.trinketId),x=C("span","ab-status-pill ab-status-trinket",(S==null?void 0:S.name)??s.trinketId);x.title=(S==null?void 0:S.description)??s.trinketId,d.append(x)}for(const S of s.statuses){const x=this.pack.core.statuses[S.id],v=C("span",`ab-status-pill ab-status-${(x==null?void 0:x.kind)??"buff"}`,`${(x==null?void 0:x.name)??S.id} ${S.duration}r`);v.title=(x==null?void 0:x.description)??S.id,d.append(v)}const f=C("span","ab-reserve-pips");t.units.forEach((S,x)=>{const v=C("span",`ab-pip${x===t.activeIndex?" ab-pip-active":S.hp<=0?" ab-pip-ko":""}`);v.title=`${S.name} (${S.hp}/${S.maxHp} HP)`,f.append(v)}),c.append(h,d,f);const g=s.maxHp>0?Math.max(0,Math.min(100,s.hp/s.maxHp*100)):0,_=C("div",`ab-hp-track${r?" ab-bearing-track":""}`),m=C("div",r?"ab-hp-fill ab-bearing-fill":`ab-hp-fill${g<=25?" ab-hp-low":g<=55?" ab-hp-mid":""}`);m.style.width=`${g}%`;const p=C("div","ab-hp-text",s.invulnerable?"UNMOVED":r?`BEARING ${s.hp} / ${s.maxHp}`:`${s.hp} / ${s.maxHp}`);_.append(m,p),e.append(a,c,_)}renderDock(e,t){const n=tn(e,"player",this.pack),r=Zd(e,this.pack,t);this.currentViewModels=r;for(let c=0;c<3;c++){const h=r[c],u=this.abilityBtns[c];u.disabled=h.disabled&&!this.inspectMode,u.style.borderLeftColor=Qo(h.effectiveness,As(h.ability)),u.textContent="";const d=C("div","ab-action-top");d.append(C("span","ab-action-name",h.ability.name),C("span","ab-hotkey",`[${h.hotkey}]`));const f=C("div","ab-action-badges");h.stunned?f.append(C("span","ab-badge ab-badge-stunned","Stunned")):(h.effectiveness==="strong"?f.append(C("span","ab-badge ab-badge-strong","Strong ▲")):h.effectiveness==="weak"&&f.append(C("span","ab-badge ab-badge-weak","Weak ▼")),h.cooldown>0&&f.append(C("span","ab-badge ab-badge-cd",`CD ${h.cooldown}`)),h.accuracy<100&&f.append(C("span","ab-badge ab-badge-acc",`${h.accuracy}%`)),h.conditionMet&&f.append(C("span","ab-badge ab-badge-bonus","★ Bonus")),f.childNodes.length===0&&f.append(C("span","",h.familyName))),u.append(d,f)}const s=!t&&(e.phase==="AWAITING_ACTION"||e.phase==="AWAITING_FORCED_SWAP")&&n.legalSwapIndices.length>0;this.swapBtn.disabled=!s,this.swapBtn.textContent="";const a=C("div","ab-action-top");a.append(C("span","ab-action-name","Swap"),C("span","ab-hotkey","[4]"));const o=C("div","ab-action-badges");if(o.append(C("span","",n.legalSwapIndices.length>0?`${n.legalSwapIndices.length} reserve${n.legalSwapIndices.length===1?"":"s"} · 50% Guard`:"No reserves")),this.swapBtn.append(a,o),!t&&e.phase==="AWAITING_ACTION"&&n.canPass){const c=mt(e,"player");this.dockBannerText.textContent=n.isStunned?`${c.name} is stunned — Swap or Pass Turn`:"No abilities ready — Pass Turn",this.passBtn.disabled=!1,this.dockBanner.classList.remove("ab-hidden")}else this.dockBanner.classList.add("ab-hidden")}createAbilityButton(e){const t=St("ab-action-btn","");t.addEventListener("pointerenter",r=>{if(r.pointerType==="mouse"){const s=this.currentViewModels[e];s&&this.showTooltip(s)}}),t.addEventListener("pointerleave",r=>{r.pointerType==="mouse"&&this.hideTooltip()}),t.addEventListener("pointerdown",r=>{r.pointerType!=="mouse"&&(this.clearHoldTimer(),this.suppressClickSlot=null,this.holdTimer=setTimeout(()=>{this.holdTimer=null,this.suppressClickSlot=e;const s=this.currentViewModels[e];s&&this.showTooltip(s)},p_))});const n=()=>{this.clearHoldTimer()};return t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n),t.addEventListener("click",()=>{if(this.suppressClickSlot===e){this.suppressClickSlot=null;return}const r=this.currentViewModels[e];if(r){if(this.inspectMode){this.showTooltip(r);return}r.disabled||this.inputLocked||(this.hideTooltip(),this.triggerAbilitySlot(e))}}),t}triggerAbilitySlot(e){var n,r,s,a;const t=this.currentViewModels[e];if(!(!t||t.disabled||this.inputLocked||!this.currentState)){if(t.ability.targetAlly){if(Jd(this.currentState,t.ability)){this.openAllyTargetDrawer(this.currentState,e,t.ability.name);return}(r=(n=this.callbacks).onAction)==null||r.call(n,{type:"ABILITY",abilityIndex:e,allyTargetIndex:this.currentState.player.activeIndex});return}(a=(s=this.callbacks).onAction)==null||a.call(s,{type:"ABILITY",abilityIndex:e})}}populateAllyTargetDrawer(e,t){this.swapList.textContent="",e.player.units.forEach((n,r)=>{const s=r===e.player.activeIndex,a=n.hp<=0,o=St("ab-swap-card","");o.disabled=a||this.inputLocked;const l=C("div","");l.append(C("div","ab-unit-name",n.name));const c=C("div","ab-unit-subrow"),h=C("span","ab-family-tag"),u=C("span","ab-family-dot");u.style.backgroundColor=Fn[n.family]??"#d8a24c",h.append(u,document.createTextNode(`${this.pack.getFamilyDisplayName(n.family)} · ${s?"Active":"Backline"}`)),c.append(h),l.append(c);const d=C("div","");d.style.textAlign="right",a?d.append(C("span","ab-badge ab-badge-stunned","KO")):d.append(C("div","ab-unit-level",`${n.hp} / ${n.maxHp} HP`)),o.append(l,d),o.addEventListener("click",()=>{var f,g;o.disabled||(this.closeSwapDrawer(),(g=(f=this.callbacks).onAction)==null||g.call(f,{type:"ABILITY",abilityIndex:t,allyTargetIndex:r}))}),this.swapList.append(o)})}populateSwapDrawer(e){this.swapList.textContent="",e.player.units.forEach((t,n)=>{const r=n===e.player.activeIndex,s=t.hp<=0,a=St("ab-swap-card","");a.disabled=r||s||this.inputLocked;const o=C("div","");o.append(C("div","ab-unit-name",t.name));const l=C("div","ab-unit-subrow"),c=C("span","ab-family-tag"),h=C("span","ab-family-dot");h.style.backgroundColor=Fn[t.family]??"#d8a24c",c.append(h,document.createTextNode(`${this.pack.getFamilyDisplayName(t.family)} · Lv ${t.level}`)),l.append(c),o.append(l);const u=C("div","");u.style.textAlign="right",r?u.append(C("span","ab-badge ab-badge-bonus","Active")):s?u.append(C("span","ab-badge ab-badge-stunned","KO")):u.append(C("div","ab-unit-level",`${t.hp} / ${t.maxHp} HP`)),a.append(o,u),a.addEventListener("click",()=>{var d,f;a.disabled||(this.swapForced=!1,this.closeSwapDrawer(),(f=(d=this.callbacks).onAction)==null||f.call(d,{type:"SWAP",targetIndex:n}))}),this.swapList.append(a)})}showTooltip(e){this.tooltipEl.textContent="";const t=C("div","ab-tooltip-title");t.append(C("span","",e.ability.name),C("span","ab-unit-level",e.familyName));const n=C("div","ab-tooltip-meta"),r=[`Hit ${e.accuracy}%`,e.ability.cooldown>0?`CD ${e.ability.cooldown}r`:"No CD"];e.ability.priority>0&&r.push("Priority +1"),e.estimatedDamage>0&&r.push(`Est. ~${e.estimatedDamage} dmg`),e.effectiveness==="strong"&&r.push("Strong ▲ (+50%)"),e.effectiveness==="weak"&&r.push("Weak ▼ (-33%)"),e.conditionMet&&r.push("★ Bonus Active");for(const a of r)n.append(C("span","",a));const s=C("div","ab-tooltip-desc",e.ability.description);this.tooltipEl.append(t,n,s),this.tooltipEl.classList.remove("ab-hidden")}hideTooltip(){this.tooltipEl.classList.add("ab-hidden")}renderLogBody(){this.logBody.textContent="";for(const e of this.logEntries)this.logBody.append(C("div",`ab-log-row ab-tone-${e.tone}`,e.text));this.logBody.scrollTop=this.logBody.scrollHeight}toggleLog(){this.setLogOpen(!this.logOpen)}clearActionRibbons(){this.lastActingSide=null;for(const e of["player","enemy"]){this.ribbonState[e]=null,this.ribbonTimers[e]&&(clearTimeout(this.ribbonTimers[e]),this.ribbonTimers[e]=null);const t=e==="player"?this.playerRibbon:this.enemyRibbon;t.textContent="",t.classList.add("is-empty"),t.classList.remove("is-fresh","is-settled")}}settleRibbon(e){const t=e==="player"?this.playerRibbon:this.enemyRibbon;t.classList.contains("is-empty")||(t.classList.remove("is-fresh"),t.classList.add("is-settled"))}updateRibbon(e,t){this.ribbonState[e]=t;const n=e==="player"?this.playerRibbon:this.enemyRibbon;n.style.setProperty("--ab-ribbon-accent",t.accent),n.textContent="";const r=C("div","ab-ribbon-main");r.append(C("span","ab-ribbon-title",t.title)),t.outcome&&r.append(C("span",`ab-ribbon-outcome ab-tone-${t.tone}`,t.outcome)),n.append(r),t.details.length>0&&n.append(C("div","ab-ribbon-detail",t.details.join(" · "))),n.classList.remove("is-empty","is-settled","is-fresh"),n.offsetWidth,n.classList.add("is-fresh"),this.ribbonTimers[e]&&clearTimeout(this.ribbonTimers[e]),this.ribbonTimers[e]=setTimeout(()=>{this.ribbonTimers[e]=null,this.settleRibbon(e)},g_)}setLogOpen(e){this.logOpen=e,e&&this.setSettingsOpen(!1),this.logPopover.classList.toggle("ab-hidden",!e),this.playerFrame.classList.toggle("ab-log-open",e),this.enemyFrame.classList.toggle("ab-log-open",e),e&&(this.logBody.scrollTop=this.logBody.scrollHeight)}toggleSettings(){this.setSettingsOpen(!this.settingsOpen)}setSettingsOpen(e){this.settingsOpen=e,e&&this.setLogOpen(!1),this.settingsPopover.classList.toggle("ab-hidden",!e),this.settingsToggleBtn.classList.toggle("ab-active",e)}toggleInspectMode(){this.inspectMode=!this.inspectMode,this.inspectToggleBtn.classList.toggle("ab-active",this.inspectMode),this.inspectMode||this.hideTooltip(),this.currentState&&(this.renderUnitFrame(this.playerFrame,this.currentState.player,!1),this.renderUnitFrame(this.enemyFrame,this.currentState.enemy,!0,this.currentState.bearingDuel),this.renderDock(this.currentState,this.inputLocked))}handleCameraSelect(e){var t,n;this.cameraMode!==e&&(this.cameraMode=e,this.syncCameraButtons(),(n=(t=this.callbacks).onCameraModeChange)==null||n.call(t,e))}syncCameraButtons(){this.camGentleBtn.classList.toggle("ab-active",this.cameraMode==="gentle_pan"),this.camStaticBtn.classList.toggle("ab-active",this.cameraMode==="static")}handleKeyDown(e){var n,r,s;if(this.disposed)return;const t=(n=e.target)==null?void 0:n.tagName;if(!(t==="INPUT"||t==="TEXTAREA"||t==="SELECT")){if(e.key==="Escape"){this.hideTooltip(),this.logOpen&&this.setLogOpen(!1),this.settingsOpen&&this.setSettingsOpen(!1),this.swapOpen&&!this.swapForced&&this.closeSwapDrawer();return}if(!(this.inputLocked||!this.currentState||this.swapOpen||!this.teamOverlay.classList.contains("ab-hidden")||!this.resultOverlay.classList.contains("ab-hidden"))){if(e.key==="1"||e.key==="2"||e.key==="3"){const a=Number(e.key)-1,o=this.currentViewModels[a];o&&!o.disabled&&(this.hideTooltip(),this.triggerAbilitySlot(a));return}if(e.key==="4"){this.swapBtn.disabled||(this.hideTooltip(),this.openSwapDrawer(this.currentState,!1));return}if(e.key==="p"||e.key==="P"){const a=tn(this.currentState,"player",this.pack);this.currentState.phase==="AWAITING_ACTION"&&a.canPass&&(this.hideTooltip(),(s=(r=this.callbacks).onAction)==null||s.call(r,{type:"PASS"}))}}}}clearHoldTimer(){this.holdTimer&&(clearTimeout(this.holdTimer),this.holdTimer=null),this.backdropSwapTimer!==null&&(clearTimeout(this.backdropSwapTimer),this.backdropSwapTimer=null)}}function ou(i){return new au(i)}function C(i,e,t){const n=document.createElement(i);return e&&(n.className=e),t!==void 0&&(n.textContent=t),n}function St(i,e,t){const n=document.createElement("button");return n.type="button",i&&(n.className=i),e&&(n.textContent=e),t&&n.setAttribute("aria-label",t),n}const or={x:0,y:4.1,z:11.8},Ds={x:0,y:2.35,z:0};function el(i,e){const t=Math.max(1,i),n=Math.max(1,e),r=t/n;if(r>=1.15)return{x:or.x,y:or.y,z:or.z,lookAtX:Ds.x,lookAtY:Ds.y,lookAtZ:Ds.z,fov:38,isPortrait:!1};const s=lu(r),a=or.z+s*3.4,o=or.y+s*1.15,l=38+s*6;return{x:0,y:Number(o.toFixed(3)),z:Number(a.toFixed(3)),lookAtX:0,lookAtY:Number(__(o,a,l,.775-s*.035).toFixed(3)),lookAtZ:0,fov:Number(l.toFixed(2)),isPortrait:r<1}}function lu(i){return Math.max(0,Math.min(1,(1.15-i)/.7))}function __(i,e,t,n){const r=Math.tan(t*Math.PI/360),s=Math.atan(i/e)-Math.atan((2*n-1)*r);return i-e*Math.tan(s)}function cu(i,e){const t=lu(Math.max(1,i)/Math.max(1,e)),n=(r,s)=>r+(s-r)*t;return{lead:{x:n(2.15,1.45),z:.15,scale:n(1.12,1)},reserves:[{x:n(4,2.45),z:n(-1.7,-5),scale:n(.6,.66)},{x:n(5.1,.8),z:n(-.6,-6.4),scale:n(.54,.66)}],maxLeadWidth:n(4.6,2.65)}}function du(i,e,t,n){if(i==="static")return{x:0,y:0,z:0};const r=Math.sin(e*.42)*.34,s=Math.cos(e*.31)*.11,a=n>.001?Math.sin(e*58)*n:0,o=n>.001?Math.cos(e*49)*n*.6:0;return{x:r+t+a,y:s+o,z:0}}const uu={player:{x:-1.95,z:.35},enemy:{x:1.95,z:-.15}},On={centerX:.5,bottomPad:.05,width:.9,height:.92};function hu(i,e,t){let n=e,r=t,s=-1,a=-1;for(let o=0;o<t;o++)for(let l=0;l<e;l++)i[(o*e+l)*4+3]<96||(l<n&&(n=l),l>s&&(s=l),o<r&&(r=o),o>a&&(a=o));return s<0?On:{centerX:(n+s+1)/2/e,bottomPad:1-(a+1)/t,width:(s-n+1)/e,height:(a-r+1)/t}}function Us(i,e=1,t=1){if(typeof document>"u")return On;const n=i.image;if(!(n!=null&&n.width))return On;const r=256,s=document.createElement("canvas");s.width=r,s.height=r;const a=s.getContext("2d",{willReadFrequently:!0});return a?(a.drawImage(n,0,0,n.width/e,n.height/t,0,0,r,r),hu(a.getImageData(0,0,r,r).data,r,r)):On}const b_=.06,v_=.45,fu=.015,kr=3.1;let pu=8;function mu(i){pu=Math.max(1,Math.min(16,Math.floor(i||1)))}function lr(i){return i.colorSpace=Pt,i.generateMipmaps=!0,i.minFilter=Wn,i.magFilter=an,i.anisotropy=pu,i.needsUpdate=!0,i}function gu(i,e){if(typeof document>"u")return null;const t=document.createElement("canvas");t.width=512,t.height=512;const n=t.getContext("2d");if(!n)return null;const r=Ts[e]??"#c8b07a";n.clearRect(0,0,512,512);const s=26,a=96,o=48,l=320,c=512-o-s,h=n.createLinearGradient(0,o,0,o+c);h.addColorStop(0,"#232833"),h.addColorStop(1,"#12151c"),n.save(),n.beginPath(),n.roundRect(a,o,l,c,28),n.fillStyle=h,n.fill(),n.lineWidth=8,n.strokeStyle=r,n.stroke(),n.beginPath(),n.arc(256,200,74,0,Math.PI*2),n.fillStyle="rgba(255,255,255,0.06)",n.fill(),n.lineWidth=4,n.strokeStyle=r,n.stroke();const u=i.split(/\s+/).filter(Boolean).slice(0,2).map(f=>{var g;return((g=f[0])==null?void 0:g.toUpperCase())??""}).join("");n.fillStyle=r,n.font="700 58px Georgia, serif",n.textAlign="center",n.textBaseline="middle",n.fillText(u||"?",256,202),n.fillStyle="#f2ead8",n.font="700 30px Georgia, serif",n.fillText(i.slice(0,18),256,336),n.fillStyle=r,n.font="600 22px system-ui, sans-serif",n.fillText(Ss[e].toUpperCase(),256,382),n.restore();const d=new hs(t);return lr(d)}class ks{constructor(e,t){P(this,"side");P(this,"group");P(this,"spritePivot");P(this,"spriteMesh");P(this,"spriteMaterial");P(this,"textureLoader");P(this,"currentTexture",null);P(this,"attackTexture",null);P(this,"castTexture",null);P(this,"attackSheetTexture",null);P(this,"attackSheetDef",null);P(this,"activePose","idle");P(this,"poseTimer",0);P(this,"sheetElapsed",0);P(this,"currentUnitId",null);P(this,"loadToken",0);P(this,"basePos");P(this,"isReserve");P(this,"baseTint");P(this,"tmpColor",new Ze);P(this,"baseScale",1);P(this,"layoutScale",1);P(this,"maxArtWidth",Number.POSITIVE_INFINITY);P(this,"hovers",!1);P(this,"idleMetrics",On);P(this,"attackMetrics",On);P(this,"castMetrics",On);P(this,"sheetMetrics",On);P(this,"isPlaceholder",!0);P(this,"dashTimer",0);P(this,"dashDuration",.52);P(this,"swapSlideOffset",0);P(this,"targetSwapSlide",0);P(this,"recoilOffset",0);P(this,"hopOffset",0);P(this,"flashTimer",0);P(this,"flashColor",new Ze(16777215));P(this,"targetOpacity",1);P(this,"currentOpacity",1);P(this,"targetTiltZ",0);P(this,"currentTiltZ",0);P(this,"stunned",!1);P(this,"deflecting",!1);P(this,"immortal",!1);P(this,"disposed",!1);this.side=e,this.basePos=uu[e],this.isReserve=!!(t!=null&&t.isReserve),this.baseTint=new Ze(this.isReserve?13157307:16777215),this.textureLoader=new cf,this.group=new ti,this.group.position.set(this.basePos.x,0,this.basePos.z),this.spritePivot=new ti,this.spritePivot.position.y=fu,this.group.add(this.spritePivot);const n=new kn(kr,kr);n.translate(0,kr/2,0),this.spriteMaterial=new Zn({color:this.baseTint.clone(),transparent:!0,alphaTest:.01,depthWrite:!1,fog:!1,side:Kt}),this.spriteMesh=new Dt(n,this.spriteMaterial),this.spriteMesh.castShadow=!0,this.spriteMesh.receiveShadow=!1,this.spriteMesh.renderOrder=this.isReserve?4:6,this.spritePivot.add(this.spriteMesh)}getCurrentUnitId(){return this.currentUnitId}getPosition(){return this.basePos}setLayout(e,t,n,r=Number.POSITIVE_INFINITY){this.basePos={x:this.side==="player"?-e:e,z:t},this.layoutScale=n,this.maxArtWidth=r,this.group.position.set(this.basePos.x,0,t),this.applyScaleAndMirror()}setVisible(e){this.group.visible=e,e||(this.currentUnitId=null)}clearActionTextures(){var e,t,n;(e=this.attackTexture)==null||e.dispose(),this.attackTexture=null,(t=this.castTexture)==null||t.dispose(),this.castTexture=null,(n=this.attackSheetTexture)==null||n.dispose(),this.attackSheetTexture=null,this.attackSheetDef=null,this.activePose="idle",this.poseTimer=0,this.sheetElapsed=0}setUnit(e){var n;if(this.disposed)return;this.currentUnitId=e.unitId,this.group.visible=!0,this.baseScale=e.scale??(e.isBoss?1.35:1),this.hovers=e.family==="flying",this.stunned=!1,this.deflecting=!1,this.immortal=!1,this.targetOpacity=e.hp>0?1:.25,this.currentOpacity=this.targetOpacity,this.targetTiltZ=e.hp>0?0:this.side==="player"?.55:-.55,this.currentTiltZ=this.targetTiltZ,this.clearActionTextures(),this.applyPlaceholder(e.name,e.family);const t=++this.loadToken;if(e.sprite&&this.textureLoader.load(e.sprite,r=>{if(this.disposed||t!==this.loadToken){r.dispose();return}lr(r),this.setTexture(r,!1)},void 0,()=>{}),!this.isReserve&&e.attackSprite&&this.textureLoader.load(e.attackSprite,r=>{var s;if(this.disposed||t!==this.loadToken){r.dispose();return}lr(r),(s=this.attackTexture)==null||s.dispose(),this.attackTexture=r,this.attackMetrics=Us(r)},void 0,()=>{}),!this.isReserve&&e.castSprite&&this.textureLoader.load(e.castSprite,r=>{var s;if(this.disposed||t!==this.loadToken){r.dispose();return}lr(r),(s=this.castTexture)==null||s.dispose(),this.castTexture=r,this.castMetrics=Us(r)},void 0,()=>{}),!this.isReserve&&((n=e.attackSheet)!=null&&n.url)){const r=e.attackSheet;this.attackSheetDef=r,this.textureLoader.load(r.url,s=>{var a;if(this.disposed||t!==this.loadToken){s.dispose();return}lr(s),s.wrapS=En,s.wrapT=En,s.repeat.set(1/r.cols,1/r.rows),s.offset.set(0,1-1/r.rows),(a=this.attackSheetTexture)==null||a.dispose(),this.attackSheetTexture=s,this.sheetMetrics=Us(s,r.cols,r.rows)},void 0,()=>{})}}setSpriteUrl(e){if(this.disposed||!e)return;const t=++this.loadToken;this.textureLoader.load(e,n=>{if(this.disposed||t!==this.loadToken){n.dispose();return}lr(n),this.setTexture(n,!1)},void 0,()=>{})}applyPlaceholder(e,t){const n=gu(e,t);n&&this.setTexture(n,!0)}setTexture(e,t){this.currentTexture&&this.currentTexture.dispose(),this.currentTexture=e,this.isPlaceholder=t,this.idleMetrics=t?On:Us(e),this.activePose==="idle"&&(this.spriteMaterial.map=e,this.spriteMaterial.needsUpdate=!0),this.applyScaleAndMirror()}applyScaleAndMirror(){const e=this.side==="enemy"&&!this.isPlaceholder?-1:1,t=this.idleMetrics,n=Math.min(this.baseScale*this.layoutScale,this.maxArtWidth/(t.width*kr)),r=this.activePose==="sheet"?this.sheetMetrics:this.activePose==="attack"?this.attackMetrics:this.activePose==="cast"?this.castMetrics:t,s=n*(t.height/r.height),a=kr*s;this.spriteMesh.scale.set(e*s,s,1),this.spriteMesh.position.set(-e*(r.centerX-.5)*a,-r.bottomPad*a-b_,0)}showIdleTexture(){this.activePose="idle",this.poseTimer=0,this.currentTexture&&(this.spriteMaterial.map=this.currentTexture,this.spriteMaterial.needsUpdate=!0),this.applyScaleAndMirror()}triggerLunge(){if(this.dashTimer=this.dashDuration,this.attackSheetTexture&&this.attackSheetDef){this.activePose="sheet",this.sheetElapsed=0;const e=this.attackSheetDef.fps??18;this.poseTimer=this.attackSheetDef.frames/e,this.spriteMaterial.map=this.attackSheetTexture,this.spriteMaterial.needsUpdate=!0,this.applyScaleAndMirror();return}this.attackTexture&&(this.activePose="attack",this.poseTimer=.56,this.spriteMaterial.map=this.attackTexture,this.spriteMaterial.needsUpdate=!0,this.applyScaleAndMirror())}triggerCastLift(){if(this.castTexture){this.activePose="cast",this.poseTimer=.58,this.spriteMaterial.map=this.castTexture,this.spriteMaterial.needsUpdate=!0,this.applyScaleAndMirror();return}if(this.attackSheetTexture&&this.attackSheetDef){this.activePose="sheet",this.sheetElapsed=0;const e=this.attackSheetDef.fps??18;this.poseTimer=this.attackSheetDef.frames/e,this.spriteMaterial.map=this.attackSheetTexture,this.spriteMaterial.needsUpdate=!0,this.applyScaleAndMirror();return}this.hopOffset=.18}triggerHitFlash(e="normal"){e!=="dot"&&(this.recoilOffset=this.side==="player"?-.42:.42),this.flashTimer=.28,e==="strong"?this.flashColor.set(16769182):e==="dot"?this.flashColor.set(16748152):this.flashColor.set(16777215)}triggerHealPulse(){this.flashTimer=.32,this.flashColor.set(8975022)}triggerDodge(){this.recoilOffset=this.side==="player"?-.65:.65}triggerKO(){this.showIdleTexture(),this.targetOpacity=.18,this.targetTiltZ=this.side==="player"?.65:-.65}setStatusVisual(e,t){e==="stunned"&&(this.stunned=t),e==="deflecting"&&(this.deflecting=t),e==="undead_immortal"&&(this.immortal=t)}setSwapVisibility(e){const t=this.side==="player"?-2:2;e?(this.swapSlideOffset=t,this.targetSwapSlide=0,this.targetOpacity=1):(this.targetSwapSlide=t,this.targetOpacity=0)}update(e,t){if(this.disposed)return;if(this.activePose==="sheet"&&this.attackSheetTexture&&this.attackSheetDef){this.sheetElapsed+=e;const h=this.attackSheetDef.fps??18,u=Math.floor(this.sheetElapsed*h);if(u>=this.attackSheetDef.frames)this.showIdleTexture();else{const d=u%this.attackSheetDef.cols,f=Math.floor(u/this.attackSheetDef.cols);this.attackSheetTexture.offset.set(d/this.attackSheetDef.cols,1-(f+1)/this.attackSheetDef.rows)}}else(this.activePose==="attack"||this.activePose==="cast")&&(this.poseTimer=Math.max(0,this.poseTimer-e),this.poseTimer<=0&&this.showIdleTexture());const n=Math.min(1,e*11);let r=0,s=0;if(this.dashTimer>0){this.dashTimer=Math.max(0,this.dashTimer-e);const h=this.dashDuration-this.dashTimer,u=this.side==="player"?1:-1,d=this.activePose==="sheet"?.55:1.55,f=this.activePose==="sheet"?.04:.14;if(h<.15){const g=h/.15,_=1-(1-g)*(1-g);r=u*d*_,s=-u*f*_}else if(h<.28)r=u*d,s=-u*f;else{const g=Math.min(1,(h-.28)/(this.dashDuration-.28)),_=1-g*g*(3-2*g);r=u*d*_,s=-u*(f*.75)*_}}this.swapSlideOffset+=(this.targetSwapSlide-this.swapSlideOffset)*n,this.recoilOffset*=Math.max(0,1-e*8.5),this.hopOffset*=Math.max(0,1-e*6.5),this.currentOpacity+=(this.targetOpacity-this.currentOpacity)*n,this.currentTiltZ+=(this.targetTiltZ-this.currentTiltZ)*n;const a=this.side==="player"?0:Math.PI*.7,o=this.activePose==="idle"&&this.targetOpacity>.5&&!this.stunned?1+Math.sin(t*2.1+a)*.014:1,l=this.stunned?Math.sin(t*7.5)*.09:0;this.group.position.x=this.basePos.x+r+this.swapSlideOffset+this.recoilOffset;const c=this.hovers&&this.targetOpacity>.5?v_+Math.sin(t*1.7+a)*.09:0;if(this.spritePivot.position.y=fu+c+Math.max(0,this.hopOffset),this.spritePivot.scale.set(1,o,1),this.spritePivot.rotation.z=this.currentTiltZ+s+l,this.spriteMaterial.opacity=this.currentOpacity,this.tmpColor.copy(this.baseTint),this.flashTimer>0){this.flashTimer=Math.max(0,this.flashTimer-e);const h=Math.min(1,this.flashTimer*3.5);this.tmpColor.lerp(this.flashColor,h*.65)}else this.deflecting?this.tmpColor.lerp(new Ze(10213119),.25+Math.sin(t*6)*.08):this.immortal&&this.tmpColor.lerp(new Ze(8118440),.28+Math.sin(t*5)*.1);this.spriteMaterial.color.copy(this.tmpColor)}dispose(){this.disposed||(this.disposed=!0,this.loadToken+=1,this.currentTexture&&(this.currentTexture.dispose(),this.currentTexture=null),this.clearActionTextures(),this.spriteMesh.geometry.dispose(),this.spriteMaterial.dispose())}}function x_(){if(typeof document>"u")return null;const i=document.createElement("canvas");i.width=512,i.height=512;const e=i.getContext("2d");if(!e)return null;e.clearRect(0,0,512,512);const t=e.createRadialGradient(256,256,24,256,256,252);t.addColorStop(0,"rgba(6, 8, 12, 0.56)"),t.addColorStop(.55,"rgba(8, 10, 14, 0.34)"),t.addColorStop(.82,"rgba(8, 10, 14, 0.12)"),t.addColorStop(1,"rgba(8, 10, 14, 0)"),e.fillStyle=t,e.fillRect(0,0,512,512);const n=new hs(i);return n.colorSpace=Pt,n.needsUpdate=!0,n}class _u{constructor(e,t){P(this,"group");P(this,"shadowPlane");P(this,"contactPlane");P(this,"contactTexture");P(this,"disposed",!1);this.group=new ti,this.contactTexture=x_();const n=new kn(24,16);n.rotateX(-Math.PI/2);const r=new nf({opacity:.42});this.shadowPlane=new Dt(n,r),this.shadowPlane.position.y=0,this.shadowPlane.receiveShadow=!0,this.group.add(this.shadowPlane);const s=new kn(11.2,5.8);s.rotateX(-Math.PI/2);const a=new Zn({color:16777215,map:this.contactTexture??void 0,transparent:!0,opacity:.9,depthWrite:!1});this.contactPlane=new Dt(s,a),this.contactPlane.position.set(0,.004,.15),this.group.add(this.contactPlane)}setBackdrop(e){}setForegroundLayer(e){}setParallaxOffset(e){}update(e){}dispose(){var e;this.disposed||(this.disposed=!0,(e=this.contactTexture)==null||e.dispose(),this.shadowPlane.geometry.dispose(),this.shadowPlane.material.dispose(),this.contactPlane.geometry.dispose(),this.contactPlane.material.dispose())}}const bu=550;class vu{constructor(e){P(this,"driver");P(this,"activeTimer",null);P(this,"activeResolve",null);P(this,"cancelled",!1);P(this,"playing",!1);this.driver=e}isPlaying(){return this.playing}cancel(){if(this.cancelled=!0,this.activeTimer!==null&&(clearTimeout(this.activeTimer),this.activeTimer=null),this.activeResolve){const e=this.activeResolve;this.activeResolve=null,e()}this.playing=!1}async play(e,t={}){var r,s;this.cancel(),this.cancelled=!1,this.playing=!0;const n=t.beatMs??bu;try{let a=!1;for(const o of e){if(this.cancelled||!a&&o.type==="DAMAGE"&&(o.sourceKind==="dot"||o.sourceKind==="weather")&&(a=!0,await this.sleep(Math.round(n*.8)),this.cancelled))break;(s=(r=this.driver).onEvent)==null||s.call(r,o);const l=await this.dispatchEvent(o,n,t);if(this.cancelled)break;l>0&&await this.sleep(l)}}finally{this.driver.focusSide(null),this.playing=!1}}async dispatchEvent(e,t,n){var r,s,a,o,l,c,h,u,d,f;switch(e.type){case"ROUND_START":return this.driver.focusSide(null),Math.round(t*.25);case"UNIT_SWAPPED":{const g=(r=n.resolveUnit)==null?void 0:r.call(n,e.side,e.unitId);return this.driver.focusSide(e.side),g&&await this.driver.swapUnit(e.side,g),Math.round(t*.45)}case"ABILITY_USED":return this.driver.focusSide(e.side),e.style==="spell"?(this.driver.castLift(e.side),(a=(s=this.driver).launchProjectile)==null||a.call(s,e.side,e.family)):e.style==="buff"?this.driver.castLift(e.side):this.driver.lunge(e.side),Math.round(t*.65);case"TURN_PASSED":return this.driver.emitCallout({side:e.side,text:"PASS",kind:"status"}),Math.round(t*.55);case"TURN_SKIPPED":return this.driver.emitCallout({side:e.side,text:"STUNNED",kind:"status"}),Math.round(t*.65);case"ATTACK_MISSED":return this.driver.dodge(e.targetSide),this.driver.emitCallout({side:e.targetSide,text:e.reason==="deflected"?"DEFLECTED":"MISS",kind:"miss"}),Math.round(t*.75);case"DAMAGE":{if(e.sourceKind==="dot"||e.sourceKind==="weather"){const S=(e.statusId??"weather").replace(/_/g," ").toUpperCase();return this.driver.focusSide(null),this.driver.hitFlash(e.targetSide,"dot"),this.driver.emitCallout({side:e.targetSide,text:`${S} -${e.amount}`,kind:"status"}),Math.round(t*1.1)}const g=e.effectiveness==="strong"?"strong":e.effectiveness==="weak"?"weak":"normal";this.driver.hitFlash(e.targetSide,g),this.driver.shake(g==="strong"?.22:.1);const _=e.effectiveness==="strong"?" ▲":e.effectiveness==="weak"?" ▼":"",m=e.effectiveness==="strong"?"strong":e.effectiveness==="weak"?"weak":"damage";this.driver.emitCallout({side:e.targetSide,text:`-${e.amount}${_}`,kind:m});const p=e.totalHits&&e.totalHits>1?.52:1;return Math.round(t*p)}case"HEAL":return e.amount>0?(this.driver.healPulse(e.side),this.driver.emitCallout({side:e.side,text:`+${e.amount}`,kind:"heal"}),Math.round(t*.75)):0;case"STATUS_APPLIED":return this.driver.setStatusVisual(e.side,e.statusId,!0),e.statusId==="deflecting"&&this.driver.castLift(e.side),this.driver.emitCallout({side:e.side,text:e.statusName,kind:"status"}),Math.round(t*.5);case"STATUS_EXPIRED":return this.driver.setStatusVisual(e.side,e.statusId,!1),Math.round(t*.2);case"STATUS_IMMUNE":return this.driver.emitCallout({side:e.side,text:"IMMUNE",kind:"miss"}),Math.round(t*.55);case"WEATHER_CHANGED":return this.driver.setWeather(e.weatherId),this.driver.emitCallout({side:"center",text:e.weatherName,kind:"weather"}),Math.round(t*.8);case"WEATHER_EXPIRED":return this.driver.setWeather(null),Math.round(t*.35);case"DELAYED_STRIKE_QUEUED":return this.driver.emitCallout({side:e.targetSide,text:`${e.abilityName} (${e.roundsRemaining}r)`,kind:"status"}),Math.round(t*.55);case"PASSIVE_TRIGGERED":return this.driver.emitCallout({side:e.side,text:Bo(e.passive),kind:"passive"}),Math.round(t*.45);case"TRINKET_TRIGGERED":return this.driver.emitCallout({side:e.side,text:`${e.trinketName}!`,kind:"passive"}),Math.round(t*.5);case"PHASE_CHANGED":{this.driver.shake(.28),e.phaseBackdrop&&((l=(o=this.driver).setArenaBackdrop)==null||l.call(o,e.phaseBackdrop)),e.phaseSprite&&((h=(c=this.driver).setUnitSprite)==null||h.call(c,e.side,e.phaseSprite)),this.driver.emitCallout({side:"center",text:e.banner,kind:"strong"});const g=globalThis,_=((u=g.setup)==null?void 0:u.audio)??((f=(d=g.SugarCube)==null?void 0:d.setup)==null?void 0:f.audio);return _&&typeof _.playStinger=="function"&&_.playStinger(e.phaseId==="overpressure"?"stinger-overpressure":"stinger-breakwater-gutter"),Math.round(t*1.15)}case"TELEGRAPH_STARTED":return this.driver.castLift(e.side),this.driver.emitCallout({side:e.side,text:`⚠ ${e.label}`,kind:"strong"}),Math.round(t*.85);case"TELEGRAPH_CANCELLED":return this.driver.emitCallout({side:e.side,text:"INTERRUPTED!",kind:"status"}),Math.round(t*.65);case"OBJECTIVE_PROGRESS":return this.driver.shake(.22),this.driver.emitCallout({side:"enemy",text:`${e.label.toUpperCase()}: ${e.broken} / ${e.total}`,kind:"strong"}),Math.round(t*1);case"UNIT_KO":return n.bearingDuel&&e.side==="enemy"?(this.driver.emitCallout({side:e.side,text:"YIELDS",kind:"status"}),Math.round(t*1.25)):(this.driver.ko(e.side),this.driver.shake(.26),this.driver.emitCallout({side:e.side,text:"KO!",kind:"strong"}),Math.round(t*1.25));case"FORCED_SWAP_REQUIRED":return this.driver.focusSide(null),0;case"BATTLE_END":return this.driver.focusSide(null),Math.round(t*.6)}}sleep(e){return e<=0||this.cancelled?Promise.resolve():new Promise(t=>{this.activeResolve=t,this.activeTimer=setTimeout(()=>{this.activeTimer=null,this.activeResolve=null,t()},e)})}}function xu(i){if(i!==void 0)return i;if(typeof window>"u")return!1;const e=window.innerWidth<=820,t=typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches;return e||t}function y_(){if(typeof document>"u")return null;const i=document.createElement("canvas");i.width=256,i.height=256;const e=i.getContext("2d");if(!e)return null;e.clearRect(0,0,256,256),e.save(),e.translate(128,128),e.rotate(-.45);const t=e.createLinearGradient(-100,-40,100,40);t.addColorStop(0,"rgba(255, 224, 150, 0)"),t.addColorStop(.35,"rgba(255, 210, 110, 0.92)"),t.addColorStop(.75,"rgba(255, 248, 220, 1)"),t.addColorStop(1,"rgba(255, 224, 150, 0)"),e.beginPath(),e.arc(0,28,96,Math.PI*1.12,Math.PI*1.88,!1),e.arc(0,46,84,Math.PI*1.88,Math.PI*1.12,!0),e.closePath(),e.fillStyle=t,e.fill(),e.beginPath(),e.arc(0,32,92,Math.PI*1.2,Math.PI*1.82,!1),e.strokeStyle="rgba(255, 255, 255, 0.95)",e.lineWidth=4,e.stroke(),e.restore();const n=new hs(i);return n.colorSpace=Pt,n.needsUpdate=!0,n}function S_(){if(typeof document>"u")return null;const i=document.createElement("canvas");i.width=256,i.height=256;const e=i.getContext("2d");if(!e)return null;e.clearRect(0,0,256,256);const t=e.createRadialGradient(128,128,36,128,128,120);t.addColorStop(0,"rgba(255, 255, 255, 0)"),t.addColorStop(.55,"rgba(255, 255, 255, 0.25)"),t.addColorStop(.76,"rgba(255, 255, 255, 0.92)"),t.addColorStop(.88,"rgba(255, 255, 255, 0.3)"),t.addColorStop(1,"rgba(255, 255, 255, 0)"),e.fillStyle=t,e.fillRect(0,0,256,256);const n=new hs(i);return n.colorSpace=Pt,n.needsUpdate=!0,n}class yu{constructor(e){P(this,"container");P(this,"renderer");P(this,"scene");P(this,"camera");P(this,"arena");P(this,"weather");P(this,"standees");P(this,"backlineStandees");P(this,"projectileGroup");P(this,"projectileCoreMat");P(this,"projectileHaloMat");P(this,"projectileFrom",new q);P(this,"projectileTo",new q);P(this,"projectileTimer",0);P(this,"projectileDuration",.28);P(this,"slashMesh");P(this,"slashMat");P(this,"slashTex");P(this,"slashTimer",0);P(this,"slashDuration",.26);P(this,"auraMesh");P(this,"auraMat");P(this,"auraTex");P(this,"auraTimer",0);P(this,"auraDuration",.42);P(this,"player");P(this,"onCallout");P(this,"onEvent");P(this,"onBackdropChange");P(this,"onParallaxChange");P(this,"phaseBackdrops");P(this,"weatherBackdrops");P(this,"hemiLight");P(this,"keyLight");P(this,"rimLight");P(this,"cameraMode");P(this,"framing");P(this,"focusLeanTarget",0);P(this,"focusLeanCurrent",0);P(this,"shakeIntensity",0);P(this,"rafId",null);P(this,"lastTimestamp",0);P(this,"elapsedSec",0);P(this,"paused",!1);P(this,"contextLost",!1);P(this,"disposed",!1);P(this,"resizeObserver",null);P(this,"handleVisibilityBound");P(this,"handleResizeBound");P(this,"handleContextLostBound");P(this,"handleContextRestoredBound");this.container=e.container,this.cameraMode=e.cameraMode??"gentle_pan",this.onCallout=e.onCallout,this.onEvent=e.onEvent,this.onBackdropChange=e.onBackdropChange,this.onParallaxChange=e.onParallaxChange,this.phaseBackdrops=e.phaseBackdrops??{},this.weatherBackdrops=e.weatherBackdrops??{};const t=xu(e.isMobile),n=Math.max(1,this.container.clientWidth||800),r=Math.max(1,this.container.clientHeight||450);this.renderer=new gg({antialias:!t,alpha:!0,powerPreference:"high-performance"}),this.renderer.setClearColor(0,0),mu(this.renderer.capabilities.getMaxAnisotropy());const s=typeof window<"u"?Math.min(window.devicePixelRatio||1,2):1;this.renderer.setPixelRatio(s),this.renderer.setSize(n,r,!1),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=sl,this.renderer.outputColorSpace=Pt,this.renderer.toneMapping=cl,this.renderer.toneMappingExposure=1.05,this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",this.renderer.domElement.style.display="block",this.container.appendChild(this.renderer.domElement),this.scene=new Qh,this.framing=el(n,r),this.camera=new Jt(this.framing.fov,n/r,.2,60),this.applyCameraPosition(0),this.hemiLight=new df(8295608,2761758,.85),this.scene.add(this.hemiLight);const a=t?1024:2048;this.keyLight=new ic(16770238,1.55),this.keyLight.position.set(4.5,9.5,6),this.keyLight.castShadow=!0,this.keyLight.shadow.mapSize.width=a,this.keyLight.shadow.mapSize.height=a,this.keyLight.shadow.camera.near=1,this.keyLight.shadow.camera.far=26,this.keyLight.shadow.camera.left=-7,this.keyLight.shadow.camera.right=7,this.keyLight.shadow.camera.top=7,this.keyLight.shadow.camera.bottom=-5,this.keyLight.shadow.bias=-5e-4,this.scene.add(this.keyLight),this.rimLight=new ic(7115460,.55),this.rimLight.position.set(-5,5.5,-5.5),this.scene.add(this.rimLight),this.arena=new _u(e.arenaBackdropUrl,e.arenaForegroundUrl),this.scene.add(this.arena.group),this.weather=new Uc(this.scene,this.hemiLight,this.keyLight,this.rimLight),this.standees={player:new ks("player"),enemy:new ks("enemy")},this.scene.add(this.standees.player.group),this.scene.add(this.standees.enemy.group);const o=h=>new ks(h,{isReserve:!0});this.backlineStandees={player:[o("player"),o("player")],enemy:[o("enemy"),o("enemy")]};for(const h of["player","enemy"])for(const u of this.backlineStandees[h])u.setVisible(!1),this.scene.add(u.group);this.applyLayout(n,r),this.projectileGroup=new ti,this.projectileCoreMat=new Zn({color:16110728}),this.projectileHaloMat=new Zn({color:16110728,transparent:!0,opacity:.35});const l=new Dt(new fs(.22,16,12),this.projectileCoreMat),c=new Dt(new fs(.44,16,12),this.projectileHaloMat);this.projectileGroup.add(l,c),this.projectileGroup.visible=!1,this.scene.add(this.projectileGroup),this.slashTex=y_(),this.slashMat=new Zn({color:16768926,map:this.slashTex??void 0,transparent:!0,opacity:0,depthWrite:!1,blending:Or,side:Kt,fog:!1}),this.slashMesh=new Dt(new kn(2.8,2.8),this.slashMat),this.slashMesh.visible=!1,this.slashMesh.renderOrder=10,this.scene.add(this.slashMesh),this.auraTex=S_(),this.auraMat=new Zn({color:10281727,map:this.auraTex??void 0,transparent:!0,opacity:0,depthWrite:!1,blending:Or,side:Kt,fog:!1}),this.auraMesh=new Dt(new kn(3.2,3.2),this.auraMat),this.auraMesh.visible=!1,this.auraMesh.renderOrder=9,this.scene.add(this.auraMesh),this.player=new vu(this.createAnimationDriver()),this.handleVisibilityBound=()=>{typeof document<"u"&&document.hidden?this.pause():this.resume()},this.handleResizeBound=()=>this.resize(),this.handleContextLostBound=h=>{h.preventDefault(),this.contextLost=!0,this.stopLoop()},this.handleContextRestoredBound=()=>{this.contextLost=!1,this.resize(),!this.paused&&!this.disposed&&this.startLoop()},typeof document<"u"&&document.addEventListener("visibilitychange",this.handleVisibilityBound),typeof window<"u"&&window.addEventListener("resize",this.handleResizeBound),this.renderer.domElement.addEventListener("webglcontextlost",this.handleContextLostBound),this.renderer.domElement.addEventListener("webglcontextrestored",this.handleContextRestoredBound),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(this.container)),this.startLoop()}createAnimationDriver(){return{lunge:e=>this.standees[e].triggerLunge(),castLift:e=>{this.standees[e].triggerCastLift(),this.triggerAuraVfx(e,"ward")},launchProjectile:(e,t)=>this.launchProjectile(e,t),hitFlash:(e,t)=>{this.standees[e].triggerHitFlash(t),this.triggerSlashVfx(e,t)},healPulse:e=>{this.standees[e].triggerHealPulse(),this.triggerAuraVfx(e,"heal")},dodge:e=>this.standees[e].triggerDodge(),ko:e=>this.standees[e].triggerKO(),setStatusVisual:(e,t,n)=>this.standees[e].setStatusVisual(t,n),setWeather:e=>this.setWeather(e),setArenaBackdrop:e=>this.setArenaBackdrop(e),setUnitSprite:(e,t)=>this.setUnitSprite(e,t),swapUnit:(e,t)=>this.swapUnit(e,t),focusSide:e=>{this.focusLeanTarget=e==="player"?-.45:e==="enemy"?.45:0},shake:e=>{this.shakeIntensity=Math.max(this.shakeIntensity,e)},emitCallout:e=>{var t;return(t=this.onCallout)==null?void 0:t.call(this,e)},onEvent:e=>{var t;return(t=this.onEvent)==null?void 0:t.call(this,e)}}}setUnits(e,t){this.disposed||(this.standees.player.setUnit(e),this.standees.enemy.setUnit(t))}applyLayout(e,t){const n=cu(e,t);for(const r of["player","enemy"]){const s=r==="enemy"?-.3:0,{lead:a}=n;this.standees[r].setLayout(a.x,a.z+s,a.scale,n.maxLeadWidth),this.backlineStandees[r].forEach((o,l)=>{const c=n.reserves[l];o.setLayout(c.x,c.z+s,c.scale)})}}setReserves(e,t){if(this.disposed)return;const n={player:e,enemy:t};for(const r of["player","enemy"]){const s=n[r],a=this.backlineStandees[r];for(let o=0;o<a.length;o++){const l=a[o],c=s[o];!c||c.hp<=0?l.setVisible(!1):(l.getCurrentUnitId()!==c.unitId||!l.group.visible)&&l.setUnit(c)}}}async swapUnit(e,t){if(this.disposed)return;const n=this.standees[e];n.setSwapVisibility(!1),await new Promise(r=>setTimeout(r,160)),!this.disposed&&(n.setUnit(t),n.setSwapVisibility(!0))}triggerAuraVfx(e,t){if(this.disposed)return;const n=this.standees[e].getPosition();this.auraMesh.position.set(n.x,1.55,n.z+.35),this.auraMesh.scale.set(.55,.55,1),this.auraMat.color.setHex(t==="heal"?8319654:10148095),this.auraMat.opacity=.9,this.auraMesh.visible=!0,this.auraTimer=this.auraDuration}triggerSlashVfx(e,t="normal"){if(this.disposed||t==="dot")return;const n=this.standees[e].getPosition();this.slashMesh.position.set(n.x,1.65,n.z+.45);const r=e==="enemy"?1:-1;this.slashMesh.scale.set(r*.85,.85,1),this.slashMesh.rotation.set(0,0,r*.25),this.slashMat.color.setHex(t==="strong"?16770180:t==="weak"?12571878:16768938),this.slashMat.opacity=1,this.slashMesh.visible=!0,this.slashTimer=this.slashDuration}launchProjectile(e,t){if(this.disposed)return;const n=e==="player"?"enemy":"player",r=this.standees[e].getPosition(),s=this.standees[n].getPosition();this.projectileFrom.set(r.x,1.55,r.z),this.projectileTo.set(s.x,1.45,s.z);const a=Ts[t]??"#f5d488";this.projectileCoreMat.color.set(a),this.projectileHaloMat.color.set(a),this.projectileGroup.position.copy(this.projectileFrom),this.projectileGroup.visible=!0,this.projectileTimer=this.projectileDuration}setArenaBackdrop(e){var n;if(this.disposed||!e)return;const t=this.phaseBackdrops[e]??e;this.arena.setBackdrop(t),(n=this.onBackdropChange)==null||n.call(this,t)}setUnitSprite(e,t){this.disposed||!t||this.standees[e].setSpriteUrl(t)}setWeather(e){var t;if(!this.disposed&&(this.weather.setWeather(e),e&&this.weatherBackdrops[e])){const n=this.weatherBackdrops[e];this.arena.setBackdrop(n),(t=this.onBackdropChange)==null||t.call(this,n)}}setCameraMode(e){this.cameraMode=e,e==="static"&&(this.focusLeanCurrent=0,this.shakeIntensity=0)}getCameraMode(){return this.cameraMode}playEvents(e,t){return this.disposed?Promise.resolve():this.player.play(e,t)}cancelPlayback(){this.player.cancel()}resize(e,t){if(this.disposed)return;const n=Math.max(1,e??this.container.clientWidth??800),r=Math.max(1,t??this.container.clientHeight??450),s=typeof window<"u"?Math.min(window.devicePixelRatio||1,2):1;this.renderer.setPixelRatio(s),this.renderer.setSize(n,r,!1),this.framing=el(n,r),this.camera.fov=this.framing.fov,this.camera.aspect=n/r,this.camera.updateProjectionMatrix(),this.applyCameraPosition(0),this.applyLayout(n,r)}pause(){this.paused=!0,this.stopLoop()}resume(){this.disposed||this.contextLost||(this.paused=!1,this.lastTimestamp=0,this.startLoop())}startLoop(){if(this.rafId!==null||this.paused||this.contextLost||this.disposed)return;const e=t=>{if(this.paused||this.contextLost||this.disposed){this.rafId=null;return}const n=this.lastTimestamp>0?Math.min(.05,(t-this.lastTimestamp)/1e3):.016;this.lastTimestamp=t,this.elapsedSec+=n,this.update(n),this.renderer.render(this.scene,this.camera),this.rafId=requestAnimationFrame(e)};this.rafId=requestAnimationFrame(e)}stopLoop(){this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null)}update(e){this.standees.player.update(e,this.elapsedSec),this.standees.enemy.update(e,this.elapsedSec);for(const t of["player","enemy"])for(const n of this.backlineStandees[t])n.group.visible&&n.update(e,this.elapsedSec);if(this.projectileTimer>0){this.projectileTimer=Math.max(0,this.projectileTimer-e);const t=1-this.projectileTimer/this.projectileDuration;this.projectileGroup.position.lerpVectors(this.projectileFrom,this.projectileTo,t),this.projectileGroup.position.y+=Math.sin(t*Math.PI)*.65;const n=.9+Math.sin(t*Math.PI)*.35;this.projectileGroup.scale.setScalar(n),this.projectileTimer<=0&&(this.projectileGroup.visible=!1)}if(this.slashTimer>0){this.slashTimer=Math.max(0,this.slashTimer-e);const t=1-this.slashTimer/this.slashDuration,n=.75+t*.65;this.slashMesh.scale.set(this.slashMesh.scale.x<0?-n:n,n,1),this.slashMesh.rotation.z+=e*(this.slashMesh.scale.x<0?1.8:-1.8),this.slashMat.opacity=Math.sin(t*Math.PI)*.95,this.slashTimer<=0&&(this.slashMesh.visible=!1)}if(this.auraTimer>0){this.auraTimer=Math.max(0,this.auraTimer-e);const t=1-this.auraTimer/this.auraDuration,n=.55+t*.95;this.auraMesh.scale.set(n,n,1),this.auraMat.opacity=Math.sin(t*Math.PI)*.88,this.auraTimer<=0&&(this.auraMesh.visible=!1)}this.arena.update(e),this.weather.update(e),this.applyCameraPosition(e)}applyCameraPosition(e){var s;e>0&&(this.focusLeanCurrent+=(this.focusLeanTarget-this.focusLeanCurrent)*Math.min(1,e*5),this.shakeIntensity=Math.max(0,this.shakeIntensity-e*1.4));const t=du(this.cameraMode,this.elapsedSec,this.focusLeanCurrent,this.shakeIntensity),n=this.cameraMode==="static"?0:t.x;this.arena&&this.arena.setParallaxOffset(n),(s=this.onParallaxChange)==null||s.call(this,n);const r=this.cameraMode!=="static"&&this.shakeIntensity>.001?Math.cos(this.elapsedSec*49)*this.shakeIntensity*.6:0;this.camera.position.set(this.framing.x+t.x,this.framing.y+r,this.framing.z+t.z),this.camera.lookAt(this.framing.lookAtX,this.framing.lookAtY,this.framing.lookAtZ)}dispose(){var e,t;if(!this.disposed){this.disposed=!0,this.player.cancel(),this.stopLoop(),typeof document<"u"&&document.removeEventListener("visibilitychange",this.handleVisibilityBound),typeof window<"u"&&window.removeEventListener("resize",this.handleResizeBound),this.renderer.domElement.removeEventListener("webglcontextlost",this.handleContextLostBound),this.renderer.domElement.removeEventListener("webglcontextrestored",this.handleContextRestoredBound),this.resizeObserver&&(this.resizeObserver.disconnect(),this.resizeObserver=null),this.standees.player.dispose(),this.standees.enemy.dispose();for(const n of["player","enemy"])for(const r of this.backlineStandees[n])r.dispose();(e=this.slashTex)==null||e.dispose(),this.slashMesh.geometry.dispose(),this.slashMat.dispose(),(t=this.auraTex)==null||t.dispose(),this.auraMesh.geometry.dispose(),this.auraMat.dispose(),this.arena.dispose(),this.weather.dispose(),this.scene.traverse(n=>{var r;if(n instanceof Dt){(r=n.geometry)==null||r.dispose();const s=Array.isArray(n.material)?n.material:[n.material];for(const a of s)a==null||a.dispose()}}),this.renderer.dispose(),this.renderer.domElement.parentElement===this.container&&this.container.removeChild(this.renderer.domElement)}}}const Su="The Wyrm's Breath weighs on you — no Gilt-grain carried";function M_(i){if(typeof i!="string")return i;if(typeof document>"u")throw new Error("Cannot resolve container selector without a DOM document.");const e=document.getElementById(i.replace(/^#/,""))??document.querySelector(i);if(!e)throw new Error(`Battle container "${i}" not found in document.`);return e}function E_(){var e;const i=globalThis;return i.State??((e=i.SugarCube)==null?void 0:e.State)}function w_(){var e;const i=globalThis;return i.Engine??((e=i.SugarCube)==null?void 0:e.Engine)}function T_(){const i=globalThis;return typeof i.jQuery=="function"?i.jQuery:typeof i.$=="function"?i.$:void 0}function Nr(i,e){const t=e==null?void 0:e.getUnit(i.unitId);return{side:i.side,unitId:i.unitId,name:i.name,family:i.family,sprite:i.sprite,attackSprite:t==null?void 0:t.attackSprite,castSprite:t==null?void 0:t.castSprite,attackSheet:t==null?void 0:t.attackSheet,scale:i.scale,isBoss:i.isBoss,hp:i.hp,maxHp:i.maxHp}}async function Mu(i,e,t){var Y;const n=e.bookId??"ashmere",r=await i.loadContentPack(n),s=r.getEncounter(e.encounterId),a=r.getArena(s.arenaId);if(e.container===void 0&&!e.createHud)throw new Error("Battle container is required when createHud is not provided.");const o=e.container!==void 0?M_(e.container):null,l=E_();let c;e.campaign?c=Pr(e.campaign,r,n):l!=null&&l.variables?(c=Pr(l.variables.campaign,r,n),l.variables.campaign=c):c=Pr(void 0,r,n);const h=yd(c,r);let u=!1,d=!1,f=null,g=[],_=[],m=0,p=null,S=null;const x=T_(),v=()=>{J()};let T=null;e.registerTeardown?T=e.registerTeardown(()=>J()):x&&typeof document<"u"&&(x(document).one(":passagestart",v),T=()=>{x(document).off(":passagestart",v)});const A=(W,B)=>{if(J(),!W)return;if(e.onNavigate){e.onNavigate(W,B);return}const se=w_();se&&typeof se.play=="function"&&se.play(W)},R=(W,B)=>{if(!f)return;const ce=(W==="player"?f.player:f.enemy).units.find(ve=>ve.unitId===B);return ce?Nr(ce,r):void 0},U=()=>{if(!f||!S||!S.setReserves)return;const W=f.player.units.filter((se,ce)=>ce!==f.player.activeIndex&&se.hp>0).map(se=>Nr(se,r)),B=f.enemy.units.filter((se,ce)=>ce!==f.enemy.activeIndex&&se.hp>0).map(se=>Nr(se,r));S.setReserves(W,B)},E=W=>{var ve,Be,Je,ee;if(u||!p||!S)return;const B=e.seed!==void 0?e.seed+m:(Date.now()^m*2654435761)>>>0;f=Od(r,{encounterId:e.encounterId,playerSquad:W.map(le=>({...le})),seed:B,startHpPct:e.startHpPct,startWeather:e.startWeather,weathered:e.weathered,startObjectivesBroken:e.startObjectivesBroken}),g=[];const se=mt(f,"player"),ce=mt(f,"enemy");if(S.setUnits(Nr(se,r),Nr(ce,r)),U(),S.setWeather(((ve=f.weather)==null?void 0:ve.id)??null),p.hideTeamSelect(),p.hideResultOverlay(),p.clearLog(),f.weathered&&((Be=p.appendLogEntry)==null||Be.call(p,{round:1,text:Su,tone:"weather"})),f.objectiveCount>0&&f.objectivesBroken>0){const le=e.encounterId.startsWith("book4:")?"Pell drives the first lock home before you've drawn breath":e.encounterId.startsWith("book3:")?"Seren rings the Frost-Bell under their chosen name":"Pip steps away from the rite";(Je=p.appendLogEntry)==null||Je.call(p,{round:1,text:`${le} — ${f.objectiveLabel}: ${f.objectivesBroken} / ${f.objectiveCount}.`,tone:"system"})}e.encounterId==="book4:tension-locks-lanterns"&&((ee=p.appendLogEntry)==null||ee.call(p,{round:1,text:"The Lamplighter's lanterns are lit along the chain — they'll pin the Anchor-Wrought once.",tone:"system"})),p.renderBattle(f,!1)},M=async W=>{if(!(u||!f||!p||!S)&&(p.appendLogEvents(W,f.round),await S.playEvents(W,{resolveUnit:R,beatMs:e.beatMs,bearingDuel:f.bearingDuel}),!(u||!f||!p))){if(U(),f.phase==="FINISHED"){const B=W.find(se=>se.type==="BATTLE_END");g=B&&B.type==="BATTLE_END"?[...B.xpResults]:[],p.renderBattle(f,!0),f.winner==="player"?(ko(c,f,g,r),p.showVictory(f,g)):p.showDefeat(f);return}p.renderBattle(f,!1),f.phase==="AWAITING_ACTION"&&tn(f,"player",r).autoSkip&&(p.showCallout({side:"player",text:"STUNNED · TURN LOST",kind:"status"}),await new Promise(se=>setTimeout(se,(e.beatMs??550)*2)),await L(void 0))}},L=async W=>{if(!(u||d||!f||!p||!S)&&f.phase!=="FINISHED"){d=!0,p.renderBattle(f,!0);try{let B;if(f.phase==="AWAITING_FORCED_SWAP"){if(!W||W.type!=="SWAP"){d=!1,p.renderBattle(f,!1);return}B=zd(f,W.targetIndex).events}else B=Hd(f,r,W).events;d=!1,await M(B)}catch(B){d=!1,!u&&f&&p&&p.renderBattle(f,!1),console.error("[AshmereBattlefield] Error resolving battle turn:",B)}}},k=()=>{if(u||!p)return;const W=Sd(c,r);p.showTeamSelect({encounter:s,roster:W,lastSquadIds:c.lastSquadIds,unlockedTrinkets:c.unlockedTrinkets??[],hardMode:c.hardMode,autoRallied:h,maxSquadSize:3,pack:r})};p=(e.createHud??ou)({container:o,pack:r,cameraMode:c.cameraMode,callbacks:{onTeamConfirm:W=>{u||(c.lastSquadIds=[...W],_=Md(c,W,r),E(_))},onLoadoutChange:(W,B)=>{u||ws(c,W,B,r)},onTrinketEquip:(W,B)=>u?{}:Sn(c,W,B),onAction:W=>{L(W)},onCameraModeChange:W=>{u||(c.cameraMode=W,S==null||S.setCameraMode(W),p==null||p.setCameraMode(W))},onVictoryContinue:()=>{u||A(e.onWin,"victory")},onDefeatRetry:()=>{u||d||(m+=1,p==null||p.hideResultOverlay(),k())},onDefeatContinue:()=>{u||(f&&ko(c,f,[],r),A(e.onLose,"defeat"))}}}),a.backdrop&&((Y=p.setArenaBackdrop)==null||Y.call(p,a.backdrop)),S=(e.createStage??(W=>new yu(W)))({container:p.getStageContainer(),arenaId:s.arenaId,arenaBackdropUrl:a.backdrop,arenaForegroundUrl:a.foregroundLayer,phaseBackdrops:a.phaseBackdrops,weatherBackdrops:a.weatherBackdrops,cameraMode:c.cameraMode,onCallout:W=>{u||p==null||p.showCallout(W)},onEvent:W=>{var B;u||(B=p==null?void 0:p.handleLiveEvent)==null||B.call(p,W)},onBackdropChange:W=>{var B;u||(B=p==null?void 0:p.setArenaBackdrop)==null||B.call(p,W)},onParallaxChange:W=>{var B;u||(B=p==null?void 0:p.setBackdropParallax)==null||B.call(p,W)}}),k();function J(){if(!u){if(u=!0,T){const W=T;T=null,W()}S&&(S.cancelPlayback(),S.dispose(),S=null),p&&(p.dispose(),p=null),t==null||t()}}return{get state(){return f},campaign:c,dispose:J}}const Eu="0.7.0-v2";function wu(){var t,n;const i=globalThis,e=i.State??((t=i.SugarCube)==null?void 0:t.State);return(n=e==null?void 0:e.variables)==null?void 0:n.campaign}function Tu(i){const e=To(i),t=new Map;let n=null;function r(){if(n){const a=n;n=null,a.dispose()}}const s=a=>{const o=a??wu();if(!o||typeof o!="object")return null;const l=o,c=typeof l.bookId=="string"?l.bookId:"ashmere",h=t.get(c)??t.get("ashmere");return{state:l,pack:h}};return{version:Eu,async start(a){r();const o=a.bookId??"ashmere",l=await e.loadContentPack(o);t.set(o,l);const c=await Mu(e,a,()=>{n===c&&(n=null)});n=c},destroy:r,async preload(a="ashmere"){const o=await e.preload(a);t.set(a,o)},exportCampaignCode(a){const o=a??wu(),l=t.get("ashmere"),c=Pr(o,l,"ashmere");return Ed(c)},importCampaignCode(a){return wd(a)},restCompendium(a){const o=s(a);o&&gd(o.state,o.pack)},createDefaultCampaign(a="ashmere"){return Ms(t.get(a),a)},createStoryCampaign(a="ashmere"){return rd(t.get(a),a)},createBook2FreshStartCampaign(){return od(t.get("book2"))},createBook3FreshStartCampaign(){return Ro(t.get("book3"))},createBook4FreshStartCampaign(){return ud(t.get("book4"))},createBook5FreshStartCampaign(){return pd(t.get("book5"))},prepareBook3CarryOverCampaign(a){const o=s(a);return o?md(o.state,t.get("book3")):Ro(t.get("book3"))},recruitCompanion(a,o,l){const c=s(a);return c?Po(c.state,o,c.pack,l):!1},setUnitLoadout(a,o,l){const c=s(a);return c&&c.pack?ws(c.state,o,l,c.pack):!1},rotateUnitLoadout(a,o,l){const c=s(a);return c&&c.pack?bd(c.state,o,l,c.pack):!1},unlockTrinket(a,o){const l=s(a);return l?hn(l.state,o):!1},equipTrinket(a,o,l){const c=s(a);return c?Sn(c.state,o,l):{}},getPack(a="ashmere"){return t.get(a)},getDownedCount(a){const o=s(a);return o?vd(o.state):0},getRosterRows(a){const o=s(a);return o?xd(o.state,o.pack):[]}}}const Au=Tu();return typeof window<"u"&&(window.AshmereBattlefield=Au,Fg()),H.AB_HUD_CSS=jd,H.ArenaDiorama=_u,H.AshmereBattlefield=Au,H.BOOK2_FRESH_START_LEVEL=sd,H.BOOK2_STARTER_IDS=ad,H.BOOK2_STARTER_TRINKET_ID=Nn,H.BOOK3_FRESH_START_LEVEL=Cr,H.BOOK3_STARTER_IDS=ld,H.BOOK3_STARTER_TRINKET_ID=Ir,H.BOOK4_FRESH_START_LEVEL=cd,H.BOOK4_STARTER_IDS=dd,H.BOOK4_STARTER_TRINKET_ID=Co,H.BOOK5_FRESH_START_LEVEL=hd,H.BOOK5_STARTER_IDS=fd,H.BOOK5_STARTER_TRINKET_ID=Io,H.BORROWED_TIME_HASTE_ROUNDS=qd,H.BORROWED_TIME_SLIP_ROUNDS=Xd,H.BattleHud=au,H.BattleStage=yu,H.CAMERA_LOOK_AT=Ds,H.CAMPAIGN_CODE_PREFIX=Rr,H.CAMPAIGN_SCHEMA_VERSION=ir,H.CANONICAL_FAMILY_IDS=Zc,H.CANONICAL_FAMILY_NAMES=Ss,H.DEFAULT_BEAT_MS=bu,H.DESKTOP_CAMERA_POS=or,H.DataLoadError=Qt,H.FAMILY_COLORS=Ts,H.FAMILY_MATRIX=Fo,H.HUD_FAMILY_COLORS=Fn,H.HUD_STYLE_ELEMENT_ID=Ko,H.MAX_LEVEL=en,H.MIN_LEVEL=Si,H.NEUTRAL_MULTIPLIER=Cd,H.STANDEE_POSITIONS=uu,H.STARTER_COMPANION_IDS=nd,H.STORY_STARTER_ID=Wt,H.STRONG_MULTIPLIER=Ad,H.StandeeRig=ks,H.TurnEventPlayer=vu,H.VERSION=Eu,H.WEAK_MULTIPLIER=Rd,H.WEATHERED_HP_LOSS=Bd,H.WEATHERED_NOTICE=Su,H.WEATHER_PRESETS=ht,H.WeatherController=Uc,H.applyBattleResultToCampaign=ko,H.applyHardModeAutoRally=yd,H.applyUnitXp=ed,H.buildAbilityButtonViewModels=Zd,H.buildCompendiumRoster=Sd,H.buildEnemyTacticalIntel=su,H.buildFieldDraughtViewModel=h_,H.buildPlayerSquadInputs=Md,H.chooseAiAction=Ud,H.chooseAiForcedSwap=Nd,H.chooseTacticalAction=Yo,H.chooseWildAction=kd,H.clampLevel=xn,H.clearDataCache=Xg,H.computeCameraFraming=el,H.computeCameraOffset=du,H.computeSandstormFlatReduction=Oo,H.computeStageLayout=cu,H.computeUnitStats=Mi,H.createBattle=Od,H.createBattleHud=ou,H.createBattlefieldAPI=Tu,H.createBook2FreshStartCampaign=od,H.createBook3FreshStartCampaign=Ro,H.createBook4FreshStartCampaign=ud,H.createBook5FreshStartCampaign=pd,H.createContentLoader=To,H.createContentPack=Qc,H.createDefaultCampaign=Ms,H.createPlaceholderTexture=gu,H.createRng=Td,H.createStoryCampaign=rd,H.cumulativeXpForLevel=qg,H.detectMobileViewport=xu,H.distributeEncounterXp=td,H.ensureCampaign=Pr,H.equipTrinket=Sn,H.evaluateAttackHit=Ld,H.evaluateAttackRawDamage=zo,H.evaluateCompanionMatchup=Jo,H.evaluateMitigatedDamage=Go,H.exportCampaignCode=Ed,H.extractBookId=zg,H.findAbilitySlot=Dd,H.formatMasteryRankBadge=iu,H.formatMasteryRankSheetLine=ru,H.formatPassiveLabel=Bo,H.formatTurnEventToLog=eu,H.formatTurnEventsBatch=tu,H.getActiveUnit=mt,H.getCampaignRosterRows=xd,H.getCompendiumMedianLevel=_d,H.getCompendiumUnitMaxHp=yn,H.getDownedCount=vd,H.getEffectiveAccuracy=$o,H.getEffectiveLoadout=Lo,H.getEffectiveSpeed=sr,H.getEffectiveness=Bt,H.getFieldDraughtHealAmount=Ho,H.getLegalActions=tn,H.getLegalSwapIndices=Dr,H.getMasteryRankMultiplier=Ao,H.getMasteryRankTier=Tr,H.getOpponentSide=Ei,H.getSandstormFlatReduction=Zg,H.getTeam=Yt,H.getTypeMultiplier=Lr,H.getUnlockedAbilities=Es,H.hasStatus=ri,H.importCampaignCode=wd,H.injectHudStyles=Kd,H.isDirectDamageAbility=As,H.isHostileAbility=Pd,H.isUnitAlive=We,H.isUnitStunned=Vo,H.loadBook=Vg,H.loadContentPack=Wg,H.loadCore=Gg,H.measureAlphaBounds=hu,H.preloadData=$g,H.prepareBook3CarryOverCampaign=md,H.previewAbilityDamage=qo,H.recruitCompanion=Po,H.resolveInitialTeamSelection=Qd,H.resolveRound=Hd,H.resolveWeatherPreset=_o,H.restCompendium=gd,H.rotateLoadoutTuple=Do,H.rotateUnitLoadout=bd,H.selfHpBelowPctMet=Xo,H.setStandeeMaxAnisotropy=mu,H.setUnitLoadout=ws,H.shouldOpenAllyPicker=Jd,H.startBattleSession=Mu,H.submitForcedSwap=zd,H.summarizeAbilityTags=Zo,H.unitCountsAsStatus=Wo,H.unlockTrinket=hn,H.validateCampaignObject=No,H.xpToNextLevel=Ar,Object.defineProperty(H,Symbol.toStringTag,{value:"Module"}),H})({});
