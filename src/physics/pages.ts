export const pageNotes: Record<string, [string, string, string?][]> = {
  'properties-of-matter': [
    [
      'An applied force can change the size or shape of a solid. An elastic body recovers its original dimensions after unloading. A plastic deformation remains when the force is removed.',
      'බලයක් යෙදූ විට ඝනයක හැඩය හෝ ප්‍රමාණය වෙනස් විය හැකිය. බලය ඉවත් කළ විට ප්‍රත්‍යාස්ථ වස්තුවක් මුල් තත්ත්වයට එයි. සුවිකාර්ය විකෘතියක් නම් ඉතිරි වේ.',
    ],
    [
      'Imagine cutting a stretched wire across its middle. Each half is in equilibrium because the other half pulls on the cut with force F. The tension is F even though both ends are pulled.',
      'දෙකෙළවරින් ඇද ඇති කම්බියක් මැදින් කැපූ ලෙස සිතන්න. එක් අර්ධයක් මත අනෙක් අර්ධය කැපුම හරහා F බලයක් යොදන නිසා එය සමතුලිතය. කම්බියේ ආතතිය F වේ.',
      'T = F',
    ],
    [
      'Tensile stress is the pull per unit original cross-sectional area. Strain compares extension with the original length and has no unit. A longer wire stretches more under the same stress.',
      'ආතන්‍ය ප්‍රත්‍යාබලය යනු මුල් හරස්කඩ ඒකක වර්ගඵලයක් මත යෙදෙන ඇදීමේ බලයයි. වික්‍රියාව දික් වීම හා මුල් දිග අතර ඒකක රහිත අනුපාතයයි. එකම ද්‍රව්‍යයේ එකම ප්‍රත්‍යාබලය යටතේ දිගු කම්බිය වැඩිපුර දික් වේ.',
      'σ = F/A • ε = ΔL/L • A = πd²/4',
    ],
    [
      'The gradient of the straight part of the stress–strain curve gives Young’s modulus. On a force–extension graph the slope also depends on the length and area of the specimen.',
      'ප්‍රත්‍යාබලය හා වික්‍රියාව අතර ප්‍රස්තාරයේ මුල් සරල රේඛාවේ අනුක්‍රමණය යං මාපාංකයයි. බලය හා දික් වීම අතර ප්‍රස්තාරයේ අනුක්‍රමණය කම්බියේ දිග හා හරස්කඩ වර්ගඵලය මත ද රඳා පවතී.',
      'Y = σ/ε = FL/(AΔL) • F/ΔL = YA/L',
    ],
    [
      'At A the straight line ends. Up to the elastic limit E, unloading still restores the original length. Beyond E the unloading line meets the extension axis at a positive value, the permanent extension.',
      'A හිදී සමානුපාතික සීමාව අවසන් වේ. ප්‍රත්‍යාස්ථ සීමාව වන E දක්වා බලය ඉවත් කළ විට මුල් දිග ලැබේ. E පසු කර බලය ඉවත් කළ විට රේඛාව දික් වීමේ අක්ෂය කපන අගය ස්ථිර දික් වීමයි.',
      'F = kx',
    ],
    [
      'At yield a large extension can occur for little change in load. After the maximum load the wire narrows locally and breaks. Work done up to any extension is the area under the force–extension curve.',
      'යටත් ලක්ෂ්‍යය අසල බලයේ සුළු වෙනසකින් විශාල දික් වීමක් සිදු වේ. උපරිම භාරය ඉක්මවූ විට කම්බිය එක් තැනක සිහින් වී කැඩෙයි. බලය හා දික් වීම අතර වක්‍රය යට වර්ගඵලය කළ කාර්යයයි.',
      'W = ∫ F dx • W = ½Fx = ½kx²',
    ],
    [
      'For a linear wire, doubling the load quadruples the strain energy. Substitution of Young’s modulus gives energy in terms of either extension or load. Dividing by the initial volume gives energy density.',
      'රේඛීය සීමාවේදී භාරය දෙගුණ කළ විට ගබඩා වූ ශක්තිය සිව් ගුණ වේ. යං මාපාංකය ආදේශ කළ විට භාරයෙන් හෝ දික් වීමෙන් ශක්තිය සොයා ගත හැකිය. මුල් පරිමාවෙන් බෙදූ විට ශක්ති ඝනත්වය ලැබේ.',
      'U = YAx²/(2L) = F²L/(2YA) • U/(AL) = ½σε',
    ],
    [
      'Sliding a face sideways through x relative to another face a distance h away produces shear strain x/h. Equal inward pressures on all faces reduce the volume. The minus sign keeps the bulk modulus positive during compression.',
      'h දුරින් පිහිටි මුහුණත් දෙකෙන් එකක් අනෙකට සාපේක්ෂව x දුරක් පැත්තට විස්ථාපනය කළ විට විරූපණ වික්‍රියාව x/h වේ. සෑම මුහුණතකටම සමාන පීඩනයක් යෙදූ විට පරිමාව අඩු වේ. ඍණ ලකුණ නිසා පරිමා මාපාංකය ධන වේ.',
      'G = (F/A)/(x/h) • K = −V Δp/ΔV',
    ],
    [
      'Stress depends on the way the force is applied. Pulling normal to a face produces tension, pushing produces compression, and a tangential force changes the angle between adjacent faces. Each modulus compares like types of stress and strain.',
      'මුහුණතකට ලම්බව ඇදීමෙන් ආතන්‍ය ප්‍රත්‍යාබලයක් ද තෙරපීමෙන් සම්පීඩක ප්‍රත්‍යාබලයක් ද ලැබේ. ස්පර්ශීය බලයකින් යාබද මුහුණත් අතර කෝණය වෙනස් වේ. එක් එක් මාපාංකය සඳහා අදාළ ප්‍රත්‍යාබලය එයට අනුරූප වික්‍රියාවෙන් බෙදන්න.',
    ],
    [
      'Rubber follows different curves on loading and unloading. The area enclosed by the loop on a force–extension graph is the energy dissipated as heat in one cycle. Repeated stretching therefore warms the rubber.',
      'රබර් පටියක් අදින විට හා මුදාහරින විට ලැබෙන වක්‍ර දෙක වෙනස්ය. බලය හා දික් වීම අතර ප්‍රස්තාරයේ වක්‍ර දෙකෙන් වට වූ වර්ගඵලය එක් චක්‍රයකදී තාපය ලෙස හානි වන ශක්තියයි. නැවත නැවත ඇදීමේදී රබර් රත් වන්නේ එබැවිනි.',
      'Q = Wᵢₙ − Wₒᵤₜ',
    ],
    [
      'Viscosity is resistance to relative motion between fluid layers. The faster layer pulls its slower neighbour forward and the slower layer pulls the faster one back. These two tangential forces form an action–reaction pair.',
      'දුස්ස්‍රාවිතාව යනු තරල ස්තර අතර සාපේක්ෂ චලිතයට ඇති ප්‍රතිරෝධයයි. වේගවත් ස්තරය මන්දගාමී ස්තරය ඉදිරියට අදියි. මන්දගාමී ස්තරය වේගවත් ස්තරය පසුපසට අදියි. මේ ස්පර්ශීය බල දෙක ක්‍රියා හා ප්‍රතික්‍රියා යුගලයකි.',
    ],
    [
      'For steady laminar flow in a cylindrical pipe the fluid at the wall is at rest. Speed increases towards the centre, where it is greatest. The gradient of the speed profile measures the change of speed across layers.',
      'නළයක ස්තරීය සුමට ප්‍රවාහයකදී බිත්තියට ස්පර්ශ වන තරලයේ වේගය ශූන්‍යය. අක්ෂය දෙසට වේගය වැඩි වී අක්ෂයේදී උපරිම වේ. වේග ප්‍රස්තාරයේ අනුක්‍රමණයෙන් ස්තර හරහා වේගය වෙනස් වන ශීඝ්‍රතාව ලැබේ.',
      'dv/dy ≈ Δv/Δy',
    ],
    [
      'Consider plates of area A a distance d apart. With a linear velocity profile, the force needed to maintain their speed difference is proportional to A and inversely proportional to d. Heating a liquid usually lowers its viscosity.',
      'වර්ගඵලය A බැගින් වූ තහඩු දෙකක් අතර පරතරය d යැයි ගනිමු. ප්‍රවේගය රේඛීයව වෙනස් වේ නම් වේග වෙනස පවත්වා ගැනීමට අවශ්‍ය බලය A ට අනුලෝමව හා d ට ප්‍රතිලෝමව සමානුපාතික වේ. උණු කිරීමේදී සාමාන්‍යයෙන් ද්‍රවයක දුස්ස්‍රාවිතාව අඩු වේ.',
      'F = ηA(v₂ − v₁)/d • η = Fd/(AΔv) • 1 Pa s = 1 kg m⁻¹ s⁻¹',
    ],
    [
      'Poiseuille’s law gives the volume passing per second in steady laminar flow through a circular tube. Doubling the radius at fixed pressure difference and length increases the flow rate sixteenfold.',
      'වෘත්තාකාර නළයක සුමට ස්තරීය ප්‍රවාහයකදී තත්පරයකට ගලා යන පරිමාව පොයිසෙයිල් නියමයෙන් ලැබේ. පීඩන වෙනස හා දිග නියතව තබා අරය දෙගුණ කළ විට පරිමා ප්‍රවාහ ශීඝ්‍රතාව 16 ගුණ වේ.',
      'Δp = p₁ − p₂ • Q = V/t = πr⁴Δp/(8ηL) • [Q] = L³T⁻¹',
    ],
    [
      'Assume the drag on a slowly moving sphere depends only on radius, viscosity and speed. Matching the powers of mass, length and time gives one power of each. Dimensions alone cannot give the numerical factor 6π.',
      'සෙමින් චලනය වන ගෝලයක ප්‍රතිරෝධී බලය අරය, දුස්ස්‍රාවිතා සංගුණකය හා වේගය මත පමණක් රඳා පවතී යැයි ගනිමු. ස්කන්ධ, දිග හා කාල මාන සැසඳූ විට එක් එක් රාශියේ බලය එක වේ. මාන විශ්ලේෂණයෙන් පමණක් 6π සංඛ්‍යාත්මක සාධකය නොලැබේ.',
      'F = kηᵃrᵇvᶜ • a = b = c = 1 • F = 6πηrv',
    ],
    [
      'A dense sphere falls under its weight. Upthrust and drag act upwards. At terminal speed their sum equals the weight. Cancel the common factors to see that the speed varies as the square of the radius.',
      'ඝනත්වය වැඩි ගෝලයක් ද්‍රවය තුළ වැටෙන විට උඩුකුරු තෙරපුම හා දුස්ස්‍රාවී බලය ඉහළට ක්‍රියා කරයි. ආන්ත වේගයේදී ඒවායේ එකතුව බරට සමාන වේ. පොදු සාධක ඉවත් කළ විට වේගය අරයේ වර්ගයට සමානුපාතික බව පෙනේ.',
      '(4πr³/3)(ρₛ − ρ𝒻)g = 6πηrvₜ • vₜ = 2r²(ρₛ − ρ𝒻)g/(9η)',
    ],
    [
      'At release the drag is zero and acceleration is greatest. As the sphere speeds up, drag increases and acceleration falls towards zero. The velocity graph flattens while the displacement graph approaches a straight line of slope vₜ.',
      'මුදාහරින විට දුස්ස්‍රාවී බලය ශූන්‍ය වන අතර ත්වරණය උපරිම වේ. වේගය වැඩි වෙද්දී ප්‍රතිරෝධය වැඩි වී ත්වරණය ශූන්‍යයට ළඟා වේ. ප්‍රවේග කාල වක්‍රය තිරස් වෙද්දී විස්ථාපන කාල වක්‍රය vₜ අනුක්‍රමණය සහිත සරල රේඛාවකට ළඟා වේ.',
      'ma = mg − U − 6πηrv',
    ],
    [
      'Parallel wires of equal length have equal extension under a common rigid support. Their loads divide in proportion to AY. For radii 10 mm and 15 mm and moduli 1.0 × 10¹¹ Pa and 1.2 × 10¹¹ Pa, subtract the inner area of the annulus before taking the ratio. On heating, the free expansions differ by 1 mm.',
      'එකම දෘඪ ආධාරකයකට සමාන්තරව සවි කළ සමාන දිග කම්බි දෙකක විතති සමාන වේ. භාරය AY අගයන්ට සමානුපාතිකව බෙදේ. වළයාකාර කොටසේ වර්ගඵලය සෙවීමට පිටත වෘත්තයෙන් ඇතුළත වෘත්තය අඩු කරන්න. රත් කළ විට නිදහස් ප්‍රසාරණ දෙකේ වෙනස 1 mm වේ.',
      'Fₐ/Fᵦ = 10²/[1.2(15² − 10²)] = 2/3 • ΔL = αLΔT • ΔLₐ = 2 mm • ΔLᵦ = 1 mm',
    ],
    [
      'Compare the same sphere at two steady speeds. A 0.1 kg block on a horizontal surface with friction coefficient 0.4 gives a string tension of 0.4 N. Subtracting the force balances cancels the weight and upthrust. The speed difference determines the viscosity.',
      'එකම ගෝලය නියත වේග දෙකකින් යන අවස්ථා සසඳන්න. ඝර්ෂණ සංගුණකය 0.4 වූ තිරස් පෘෂ්ඨයක 0.1 kg කුට්ටියක් නිසා තන්තුවේ ආතතිය 0.4 N වේ. බල සමීකරණ දෙක අඩු කළ විට බර හා උඩුකුරු තෙරපුම ඉවත් වේ. වේග වෙනසෙන් දුස්ස්‍රාවිතා සංගුණකය සොයන්න.',
      'T = μmg = 0.4 N • T = 6πηr(v₁ − v₂) • η = 0.4/(6π × 0.02 × 1.5) ≈ 0.707 Pa s',
    ],
    [
      'Copper and iron wires joined in series carry the same tension. Their extensions add to 10 mm. The ratio of L/(AY) for copper and iron is 13 to 7, giving extensions of 6.5 mm and 3.5 mm. Their stored energies add to 3.25 J.',
      'ශ්‍රේණිගතව සම්බන්ධ කළ තඹ හා යකඩ කම්බි දෙකෙහි ආතතිය සමානය. මුළු විතතිය 10 mm වේ. තඹ හා යකඩ සඳහා L/(AY) අනුපාතය 13 ට 7 බැවින් විතති පිළිවෙළින් 6.5 mm හා 3.5 mm වේ. මුළු ශක්තිය 3.25 J වේ.',
      'x₁/x₂ = 13/7 • F = 650 N • U₁ = ½ × 650 × 0.0065 = 2.1125 J • U₂ = 1.1375 J',
    ],
    [
      'For a central load, taking moments about either wire gives 50 N at the other. Equal extension requires equal values of AY for equal wire lengths. If instead the diameters are fixed, move the load towards the stiffer wire so it carries the larger share.',
      'භාරය මැද තැබූ විට එක් කම්බියක් වටා ඝූර්ණ ගැනීමෙන් අනෙක් කම්බියේ ආතතිය 50 N බව ලැබේ. දිග සමාන නම් සමාන විතති සඳහා AY අගයන් සමාන විය යුතුය. විෂ්කම්භ නියත විට වැඩි දෘඪතාව ඇති කම්බිය වැඩි භාරයක් දරන සේ භාරය එදෙසට ගෙන යන්න.',
      'T₁ + T₂ = 100 N • 0.20T₂ = 0.10 × 100 • T₁/T₂ = A₁Y₁/(A₂Y₂)',
    ],
    [
      'Within a liquid the molecular attractions on a molecule balance on average. At the free surface there are fewer neighbours above it. Bringing more molecules to the surface requires work, so the surface tends to contract.',
      'ද්‍රවය තුළ අණුවක් මත ඇති ආකර්ෂණ බල සාමාන්‍යයෙන් තුලනය වේ. නිදහස් පෘෂ්ඨයේ අණුවකට ඉහළින් ඇති අසල්වැසි අණු අඩුය. තවත් අණු පෘෂ්ඨයට ගෙන ඒමට කාර්යය කළ යුතු නිසා පෘෂ්ඨය හැකිළීමට නැඹුරු වේ.',
    ],
    [
      'Draw an imaginary line on a liquid surface. The liquid on either side pulls the other at right angles to this line, tangentially to the surface. Surface tension is this force per unit length of the line.',
      'ද්‍රව පෘෂ්ඨයේ මනඃකල්පිත රේඛාවක් අඳින්න. එහි දෙපස ඇති ද්‍රව කොටස් රේඛාවට ලම්බව පෘෂ්ඨයට ස්පර්ශීය දිශාවට එකිනෙක අදිති. රේඛාවේ ඒකක දිගකට ඇති මේ බලය පෘෂ්ඨික ආතතියයි.',
      'γ = F/L • F = γL • [γ] = N m⁻¹',
    ],
    [
      'Measure the contact angle through the liquid between the solid wall and the tangent to the liquid surface. An acute angle produces a concave meniscus at a vertical wall. An obtuse angle produces a convex one.',
      'ඝන බිත්තිය හා ද්‍රව පෘෂ්ඨයට ඇඳි ස්පර්ශකය අතර කෝණය ද්‍රවය තුළින් මනින්න. මේ ස්පර්ශ කෝණය සුළු කෝණයක් නම් අවතල පෘෂ්ඨයක් ද මහා කෝණයක් නම් උත්තල පෘෂ්ඨයක් ද ලැබේ.',
      'θ < 90° ⇒ cos θ > 0 • θ > 90° ⇒ cos θ < 0',
    ],
    [
      'Cohesion acts between molecules of the same substance. Adhesion acts between unlike substances. Wetting depends on the liquid, the solid and the surrounding medium. Grease on the wall can change the observed angle.',
      'එකම ද්‍රව්‍යයේ අණු අතර සංසක්ත බල ද වෙනස් ද්‍රව්‍යවල අණු අතර ආසක්ත බල ද ක්‍රියා කරයි. තෙත් වීම ද්‍රවය, ඝනය හා වටපිට මාධ්‍යය මත රඳා පවතී. බිත්තියේ තෙල් තැවරීමෙන් ස්පර්ශ කෝණය වෙනස් විය හැකිය.',
    ],
    [
      'At a flat interface the pressures just on either side are equal. Curvature changes the balance. A drop and an air bubble in a liquid have one interface each. A soap bubble has an inner and an outer interface.',
      'සමතල අතුරු මුහුණතක් දෙපස ඊට ඉතා ආසන්න පීඩන සමානය. වක්‍රතාව නිසා මේ සමතුලිතතාව වෙනස් වේ. ද්‍රව බිඳුවකට හා ද්‍රවයක් තුළ වායු බුබුළකට ඇත්තේ එක් අතුරු මුහුණත බැගිනි. සබන් බුබුළකට ඇතුළත හා පිටත පෘෂ්ඨ දෙකක් ඇත.',
    ],
    [
      'Imagine a spherical drop cut into hemispheres. Tension acts around the circumference of the cut. Pressure acts over the projected disc. Balance these forces to get the internal pressure above the outside pressure.',
      'ගෝලාකාර බිඳුවක් අර්ධ ගෝල දෙකකට කැපූ ලෙස සිතන්න. කැපුමේ පරිධිය දිගේ පෘෂ්ඨික ආතති බලය ක්‍රියා කරයි. පීඩන වෙනසට අදාළ වර්ගඵලය වෘත්තාකාර කැපුමේ වර්ගඵලයයි. බල සමතුලිත කිරීමෙන් අතිරික්ත පීඩනය ලැබේ.',
      'Δp × πR² = γ × 2πR • Δp = 2γ/R',
    ],
    [
      'A graph of excess pressure against radius is a decreasing hyperbola. Plotting excess pressure against reciprocal radius gives a straight line through the origin. At the same radius a thin soap bubble has twice the pressure difference of a drop with the same surface tension.',
      'අතිරික්ත පීඩනය අරයට එරෙහිව ඇඳි විට අඩුවන වක්‍රයක් ලැබේ. අරයේ පරස්පරයට එරෙහිව ඇඳි විට මූලය හරහා යන සරල රේඛාවකි. අරය හා පෘෂ්ඨික ආතතිය සමාන විට සබන් බුබුළක පීඩන වෙනස බිඳුවක අගය මෙන් දෙගුණයකි.',
      'Δp = 2γ/R • Δpₛₒₐₚ = 4γ/R',
    ],
    [
      'A smaller soap bubble has the higher internal pressure. If two bubbles are connected, air initially flows towards the larger one. In a narrow glass tube a wetting liquid rises above the reservoir level while a non-wetting liquid is depressed.',
      'කුඩා සබන් බුබුළේ අභ්‍යන්තර පීඩනය වැඩිය. බුබුළු දෙකක් සම්බන්ධ කළ විට මුලින් වාතය විශාල බුබුළ දෙසට ගලයි. පටු වීදුරු නළයක වීදුරු තෙත් කරන ද්‍රවයක් පිටත මට්ටමට වඩා ඉහළ යයි. තෙත් නොකරන ද්‍රවයක් පහළ යයි.',
      'p₁ − p₂ = 4γ(1/R₁ − 1/R₂)',
    ],
    [
      'For a capillary tube of radius r, only the vertical components of the surface forces support the liquid. Horizontal components cancel around the rim. Equate the upward force to the weight of the raised liquid column.',
      'අරය r වූ කේශික නළයක ද්‍රවය දරන්නේ පෘෂ්ඨික බලවල සිරස් සංරචක පමණි. වටය දිගේ තිරස් සංරචක අවලංගු වේ. ඉහළට ඇති බලය ඉහළ නැගි ද්‍රව කඳේ බරට සමාන කරන්න.',
      '2πrγ cos θ = πr²hρg • h = 2γ cos θ/(ρgr)',
    ],
    [
      'For a wetting liquid, the pressure immediately below a concave meniscus is less than atmospheric pressure. Going down a vertical distance h adds ρgh to the pressure. At the level of the outside surface this restores atmospheric pressure.',
      'අවතල ද්‍රව පෘෂ්ඨයට යටින් පීඩනය වායුගෝලීය පීඩනයට වඩා අඩුය. සිරස්ව h දුරක් පහළට යන විට පීඩනය ρgh ප්‍රමාණයකින් වැඩි වේ. පිටත ද්‍රව මට්ටමේදී යළි වායුගෝලීය පීඩනය ලැබේ.',
      'p = p₀ − 2γ/R • p + ρgh = p₀ • R = r/cos θ',
    ],
    [
      'Trace the pressure down a suspended column with two menisci curving the same way. Subtract the upper pressure jump, add the hydrostatic increase and add the lower jump to return to atmospheric pressure. The upper meniscus must be more sharply curved.',
      'එකම දිශාවට වක්‍ර වූ පෘෂ්ඨ දෙකක් අතර රැඳුණු ද්‍රව කඳක ඉහළ සිට පහළට පීඩනය සලකන්න. ඉහළ පෘෂ්ඨයේ පීඩන අඩුව අඩු කර, ද්‍රව කඳෙහි හා පහළ පෘෂ්ඨයේ පීඩන වැඩිවීම් එකතු කළ විට නැවත වායුගෝලීය පීඩනය ලැබේ. ඉහළ පෘෂ්ඨයේ වක්‍රතා අරය කුඩාය.',
      'ρgh = 2γ(1/R₁ − 1/R₂) • R₁ < R₂',
    ],
    [
      'A flat lower surface contributes no pressure difference. If it bulges downwards, both curved surfaces can support the column. With complete wetting at the top and a hemispherical lower end the greatest possible height is twice the usual capillary rise.',
      'පහළ පෘෂ්ඨය සමතල නම් එහි පීඩන වෙනස ශූන්‍යය. එය පහළට නෙරා ඇත්නම් වක්‍ර පෘෂ්ඨ දෙකම ද්‍රව කඳ දැරීමට දායක වේ. ඉහළදී පූර්ණ තෙත් වීමත් පහළදී අර්ධ ගෝලාකාර පෘෂ්ඨයකුත් ඇති විට උපරිම උස සාමාන්‍ය කේශික උස මෙන් දෙගුණයකි.',
      'ρgh = 2γ(1/R₁ + 1/R₂) • hₘₐₓ = 4γ/(ρgr)',
    ],
    [
      'At the open lower end of the tube the curved surface can change shape as the column height changes. Its smallest possible radius of curvature is the radius of the tube. The greatest pressure jump occurs when the surface is hemispherical.',
      'නළයේ පහළ විවෘත කෙළවරේ ද්‍රව පෘෂ්ඨයේ හැඩය ද්‍රව කඳේ උස සමඟ වෙනස් විය හැකිය. වක්‍රතා අරයේ අවම අගය නළයේ අරයයි. පෘෂ්ඨය අර්ධ ගෝලාකාර වූ විට පීඩන වෙනස උපරිම වේ.',
      'R ≥ r • Δpₘₐₓ = 2γ/r',
    ],
    [
      'A soap film pulls on a movable wire of length L from both faces. Moving the wire out by x increases the total area by 2Lx. At constant temperature, work per unit increase of area equals surface tension.',
      'සබන් පටලයේ මුහුණත් දෙකම දිග L වන චලනය කළ හැකි කම්බිය මත බල යොදයි. කම්බිය x දුරක් පිටතට ගෙන ගිය විට මුළු වර්ගඵලය 2Lx කින් වැඩි වේ. නියත උෂ්ණත්වයේදී ඒකක වර්ගඵල වැඩිවීමකට කළ කාර්යය පෘෂ්ඨික ආතතියයි.',
      'F = 2γL • ΔW = 2γLx = γΔA • 1 J m⁻² = 1 N m⁻¹',
    ],
    [
      'For a fully wetted rectangular plate 5 cm wide and 0.5 cm thick the contact length is its perimeter, 11 cm. For an object supported along a 6 cm contact line, divide the maximum upward force by g to obtain the maximum supported mass, neglecting buoyancy.',
      'පළල 5 cm හා ඝනකම 0.5 cm වූ සම්පූර්ණයෙන් තෙත්වූ තහඩුවක ස්පර්ශ රේඛාවේ දිග එහි පරිමිතිය වන 11 cm ය. ස්පර්ශ රේඛාව 6 cm වූ වස්තුවකට උඩුකුරු තෙරපුම නොසලකා උපරිම ඉහළ බලය g න් බෙදූ විට දැරිය හැකි උපරිම ස්කන්ධය ලැබේ.',
      'γ = 0.072 N/m • F = 0.072 × 0.11 = 7.92 mN • m = 0.072 × 0.06/10 = 432 mg',
    ],
    [
      'For complete wetting, water in a tube of radius 0.5 mm rises 28.8 mm. For a second liquid with contact angle 60°, radius 0.2 mm and surface tension 0.062 N/m, the radius of curvature is 0.4 mm. Use the liquid density when calculating the height.',
      'සම්පූර්ණයෙන් තෙත් වන විට අරය 0.5 mm වූ නළයක ජලය 28.8 mm ඉහළ නගී. ස්පර්ශ කෝණය 60° ද නළයේ අරය 0.2 mm ද පෘෂ්ඨික ආතතිය 0.062 N/m ද වන දෙවැනි ද්‍රවයේ වක්‍රතා අරය 0.4 mm වේ. උස ගණනයට ද්‍රවයේ ඝනත්වය යොදන්න.',
      'h = 2 × 0.072/(1000 × 10 × 0.0005) • R = r/cos 60° = 0.4 mm • ρ = 800 kg/m³ ⇒ h = 38.75 mm',
    ],
    [
      'The liquid of density 800 kg/m³ initially wets a tube of radius 0.40 mm completely and rises 6 cm. In another tube of equal radius, the rise is 4 cm. Divide the two height equations to cancel the radius, surface tension and density.',
      'ඝනත්වය 800 kg/m³ වූ ද්‍රවයක් මුලදී අරය 0.40 mm වූ නළය සම්පූර්ණයෙන් තෙත් කර 6 cm ඉහළ නගී. අරය සමාන වෙනත් නළයකදී උස 4 cm වේ. උස සඳහා සමීකරණ දෙක බෙදූ විට අරය, පෘෂ්ඨික ආතතිය හා ඝනත්වය අවලංගු වේ.',
      'γ = h₁ρgr/2 = 0.096 N/m • cos θ = h₂/h₁ = 2/3 • θ ≈ 48.2° • R = r/cos θ = 0.60 mm',
    ],
    [
      'When air is blown through the same tube with its lower end 5 mm below the surface, the pressure must overcome both the 40 Pa liquid head and the pressure jump at the air–liquid boundary. A hemisphere at the tip needs the highest pressure.',
      'එම නළයේ පහළ කෙළවර ද්‍රව මට්ටමට 5 mm පහළින් තබා වාතය පිඹින විට ද්‍රව කඳෙන් ලැබෙන 40 Pa පීඩනය හා වාත ද්‍රව අතුරු මුහුණතේ පීඩන වෙනස යන දෙකම ඉක්මවිය යුතුය. බුබුළ අර්ධ ගෝලාකාර වන විට අවශ්‍ය පීඩනය උපරිම වේ.',
      'p − p₀ = ρgh + 2γ/r = 40 + 480 = 520 Pa',
    ],
    [
      'Water rises between two clean vertical glass plates 10 cm wide and 1 mm apart. There are two long contact lines. Equating the upward force to the weight shows that the width cancels. Halving the separation would double the rise.',
      'පළල 10 cm බැගින් වූ සිරස් පිරිසිදු වීදුරු තහඩු දෙකක් අතර පරතරය 1 mm ය. දිගු ස්පර්ශ රේඛා දෙකක් ඇත. ඉහළට යෙදෙන බලය ජල කඳේ බරට සමාන කළ විට පළල අවලංගු වේ. පරතරය අඩක් කළහොත් උස දෙගුණ වේ.',
      'F = 2γL = 0.0144 N • ρgLdh = 2γL • h = 2γ/(ρgd) = 14.4 mm',
    ],
    [
      'A soap bubble at the upper end increases the air pressure by 112 Pa, opposing a 288 Pa capillary pressure. The net pressure supports 1.76 cm of water. In the inverted arrangement, equal meniscus jumps cancel. The bubble pressure alone balances a 3 cm column.',
      'ඉහළ කෙළවරේ සබන් බුබුළ වායු පීඩනය 112 Pa කින් වැඩි කරන නිසා 288 Pa කේශික පීඩනයට විරුද්ධව ක්‍රියා කරයි. ශුද්ධ පීඩනයෙන් 1.76 cm ජල කඳක් දැරිය හැකිය. පෙරළූ සැකැස්මේ පෘෂ්ඨ දෙකේ සමාන පීඩන වෙනස්කම් අවලංගු වේ. 3 cm ජල කඳ දරන්නේ බුබුළේ අතිරික්ත පීඩනයෙනි.',
      'h = (288 − 112)/10⁴ m • 4γ/R = ρgh • γ = 1000 × 10 × 0.03 × 0.002/4 = 0.15 N/m',
    ],
  ],
  measurement: [
    [
      'Use a model to connect observations of matter and energy. A prediction must be testable by an independent experiment.',
      'පදාර්ථය හා ශක්තිය පිළිබඳ නිරීක්ෂණ ආකෘතියකින් සම්බන්ධ කරන්න. එහි අනාවැකි ස්වාධීන පරීක්ෂණයකින් විමසිය හැකි විය යුතුය.',
    ],
    [
      'A measurement compares a quantity with an agreed unit. Compare orders of magnitude from nuclei to galaxies, and electrons to stars.',
      'මිනුමකදී රාශියක් සම්මත ඒකකයක් සමග සසඳයි. න්‍යෂ්ටි හා මන්දාකිණිවල දිගත් ඉලෙක්ට්‍රෝන හා තාරකාවල ස්කන්ධත් දහයේ බලවලින් සසඳන්න.',
      '1 m = 10¹⁵ fm',
    ],
    [
      'Length, mass, time, thermodynamic temperature, electric current, luminous intensity and amount of substance take these respective units. The plane angle uses arc length and the solid angle uses spherical area.',
      'දිග, ස්කන්ධය, කාලය, තාපගතික උෂ්ණත්වය, විද්‍යුත් ධාරාව, දීප්ත තීව්‍රතාව හා ද්‍රව්‍ය ප්‍රමාණය සඳහා පිළිවෙළින් මෙම ඒකක යොදයි. තල කෝණයට චාප දිගත් ඝන කෝණයට ගෝල පෘෂ්ඨයේ වර්ගඵලයත් යොදයි.',
      'm, kg, s, K, A, cd, mol',
    ],
    [
      'Express potential difference, resistance, conductance, inductance and capacitance using base units by substituting the joule and coulomb.',
      'ජූලය හා කූලෝමය ආදේශ කර විභව අන්තරය, ප්‍රතිරෝධය, සන්නායකතාව, ප්‍රේරණතාව හා ධාරිතාව මූලික ඒකකවලින් ලියන්න.',
      'V = kg m² s⁻³ A⁻¹ • Ω = kg m² s⁻³ A⁻² • S = kg⁻¹ m⁻² s³ A² • H = kg m² s⁻² A⁻² • F = kg⁻¹ m⁻² s⁴ A²',
    ],
    [
      'Refractive index, relative density, strain and coefficient of friction are ratios. The units cancel. Distinguish the prefixes milli and mega by case.',
      'වර්තනාංකය, සාපේක්ෂ ඝනත්වය, වික්‍රියාව හා ඝර්ෂණ සංගුණකය අනුපාත බැවින් ඒකක කැපේ. මිලි හා මෙගා හඳුනා ගැනීමට අකුරේ විශාලත්වය බලන්න.',
      '1 MW = 10⁹ mW • T = kg s⁻² A⁻¹',
    ],
    [
      'Use M, L and T for mass, length and time. Distinguish the symbol for a quantity from its dimension and its unit.',
      'ස්කන්ධය, දිග හා කාලය සඳහා M, L හා T යොදන්න. රාශියේ සංකේතය, මානය හා ඒකකය වෙන් කර හඳුනාගන්න.',
      '[ℓ] = L • [t] = T • [m] = M',
    ],
    [
      'Force times time and mass times velocity have equal dimensions. Pressure is force divided by area and power is work divided by time.',
      'බලය හා කාලයේ ගුණිතයේ මාන ගම්‍යතාවයේ මානවලට සමානය. පීඩනයට බලය වර්ගඵලයෙන් ද ක්ෂමතාවට කාර්යය කාලයෙන් ද බෙදන්න.',
      '[F][t] = MLT⁻¹ = [m][v]',
    ],
    [
      'One hour contributes one factor of 3600 in velocity but two factors in acceleration. Convert the numerator and denominator separately.',
      'ප්‍රවේගයේදී පැයකට 3600 සාධකය වරක් ද ත්වරණයේදී දෙවරක් ද යෙදේ. ලවය හා හරය වෙන වෙනම හරවන්න.',
      '1 km/h = 1000/3600 m/s • 7200 km/h² = 5/9 m/s²',
    ],
    [
      'The cubic length in density contributes three factors of 100. For momentum, change the gram and the centimetre separately.',
      'ඝනත්වයේ ඝන දිග නිසා 100 සාධකය තුන්වරක් යෙදේ. ගම්‍යතාව සඳහා ග්‍රෑමය හා සෙන්ටිමීටරය වෙන්ව හරවන්න.',
      '1 kg/m³ = 10⁻³ g/cm³ • 1 g cm/s = 10⁻⁵ kg m/s',
    ],
    [
      'For a small swing, double the period by making the string four times as long. Changing the mass alone has no effect.',
      'කුඩා දෝලනයකදී කාලාවර්තය දෙගුණ කිරීමට නූලේ දිග සිව්ගුණ කරන්න. ස්කන්ධය පමණක් වෙනස් කළ විට කාලාවර්තය වෙනස් නොවේ.',
      'T′/T = √(ℓ′/ℓ)',
    ],
    [
      'Collect the powers of each base dimension before solving. The tension contributes one power of mass and two inverse powers of time.',
      'ඝාත සෙවීමට පෙර එක් එක් මූලික මානයේ බල එකතු කරන්න. ආතතියෙන් ස්කන්ධයේ පළමු බලයත් කාලයේ ඍණ දෙවන බලයත් ලැබේ.',
      'LT⁻¹ = Mˣ⁺ᶻ Lˣ⁺ʸ T⁻²ˣ',
    ],
    [
      'The pressure-to-density ratio has the dimensions of speed squared. An experiment or theory is needed to fix the dimensionless factor.',
      'පීඩනය හා ඝනත්වය අතර අනුපාතයට වේගයේ වර්ගයේ මාන ඇත. මාන රහිත සාධකය සෙවීමට පරීක්ෂණයක් හෝ න්‍යායක් අවශ්‍යය.',
      '[P/ρ] = (ML⁻¹T⁻²)/(ML⁻³) = L²T⁻²',
    ],
  ],
  'electric-fields': [
    [
      'Contact forces require touching bodies. Gravity, electric and magnetic forces act across a separation.',
      'ස්පර්ශ බලයට වස්තු ස්පර්ශ විය යුතුය. ගුරුත්ව, විද්‍යුත් හා චුම්බක බල දුර සිට ක්‍රියා කරයි.',
    ],
    [
      'A stationary spring balance reads weight. Divide its reading by the hanging mass to measure local field strength.',
      'නිශ්චල දුනු තරාදියේ බර පාඨාංකය එල්ලූ ස්කන්ධයෙන් බෙදා ගුරුත්ව ක්ෂේත්‍ර තීව්‍රතාව සොයන්න.',
      'F = mg • g = F/m (N kg⁻¹)',
    ],
    [
      'The mutual attractions are equal and opposite, even for unequal masses. Measure separation between centres.',
      'ස්කන්ධ අසමාන වුවත් ආකර්ෂණ බල සමාන හා ප්‍රතිවිරුද්ධය. දුර කේන්ද්‍ර අතර මනින්න.',
      'F = GMm/r² • [G] = M⁻¹L³T⁻²',
    ],
    [
      'In a circular orbit gravity supplies the centripetal force. Radius includes altitude.',
      'වෘත්තාකාර කක්ෂයේ කේන්ද්‍රාභිසාරී බලය ගුරුත්වයෙන් ලැබේ. අරයට උස එකතු කරන්න.',
      'r = R + h • mv²/r = GMm/r² • v = √(GM/r)',
    ],
    [
      'Substitute the circumference divided by the period for speed. A geostationary orbit must also be equatorial and eastward.',
      'වේගයට පරිධිය කාලාවර්තයෙන් බෙදා යොදන්න. භූස්ථාවර කක්ෂය සමක තලයේ නැගෙනහිර දෙසට විය යුතුය.',
      'v = 2πr/T • T² = 4π²r³/(GM)',
    ],
    [
      'Potential is energy per unit mass. It stays negative on both sides of the source while the field reverses direction.',
      'ඒකක ස්කන්ධයක ශක්තිය විභවයයි. දෙපස විභවය ඍණ වුවත් ක්ෂේත්‍ර දිශාව මාරු වේ.',
      'V = −GM/r • gᵣ = −dV/dr',
    ],
    [
      'At minimum escape speed the final kinetic energy at infinity is zero. The launch mass cancels.',
      'අවම වියෝග ප්‍රවේගයේදී අනන්තයේ චාලක ශක්තිය ශූන්‍යය. වස්තුවේ ස්කන්ධය කැපේ.',
      '½mv² − GMm/R = 0 • v = √(2GM/R) = √(2gR)',
    ],
    [
      'Rubbing transfers electrons between materials. Count the excess or missing electrons from the magnitude of charge.',
      'පිරිමැදීමෙන් ද්‍රව්‍ය අතර ඉලෙක්ට්‍රෝන මාරු වේ. ආරෝපණ විශාලත්වයෙන් අතිරික්ත හෝ හිඟ ඉලෙක්ට්‍රෝන ගණන සොයන්න.',
      'n = abs(Q)/e',
    ],
    [
      'The oil drop experiment compares the vertical electric force with the effective weight of a charged droplet.',
      'තෙල් බිඳු පරීක්ෂණයේදී ආරෝපිත බිඳුවේ සිරස් විද්‍යුත් බලය සඵල බර සමග සසඳයි.',
      'E = V/d • abs(q)E = mg − U',
    ],
    [
      'For a deflected suspended charge resolve the tension vertically and horizontally. Divide to eliminate tension.',
      'ඇලවූ නූලේ ආතතිය සිරස් හා තිරස් දිශාවලට විභේදනය කර බෙදීමෙන් ආතතිය ඉවත් කරන්න.',
      'T cos θ = mg • T sin θ = qE • tan θ = qE/(mg)',
    ],
    [
      'A dielectric reduces the electrostatic force at fixed charges and separation by its relative permittivity.',
      'ආරෝපණ හා දුර නියත විට පාරවිද්‍යුත් ද්‍රව්‍යයේ සාපේක්ෂ පාරවේද්‍යතාව අනුව බලය අඩු වේ.',
      'ε = εᵣε₀ • F = F₀/εᵣ • ε₀ ≈ 8.85 × 10⁻¹² F m⁻¹',
    ],
    [
      'On a signed field graph take right as positive. The field points away from a positive charge on either side.',
      'ක්ෂේත්‍ර ප්‍රස්තාරයේ දකුණ ධන ලෙස ගන්න. ධන ආරෝපණයක දෙපස ක්ෂේත්‍රය එයින් ඉවතට යොමු වේ.',
      'Eₓ = kQx/abs(x)³',
    ],
    [
      'Equal opposite charges reinforce between them. Equal like charges cancel at their midpoint.',
      'සමාන විෂම ආරෝපණ අතර ක්ෂේත්‍ර එකතු වේ. සමාන සජාතීය ආරෝපණ අතර මධ්‍ය ලක්ෂ්‍යයේ ක්ෂේත්‍රය ශූන්‍යය.',
    ],
    [
      'The tangent to a line gives field direction. Lines crossing a perpendicular patch more densely indicate a stronger field.',
      'බල රේඛාවේ ස්පර්ශකය ක්ෂේත්‍ර දිශාව දක්වයි. ලම්බ ඒකක වර්ගඵලයක රේඛා වැඩි විට ක්ෂේත්‍රය ප්‍රබලය.',
    ],
    [
      'On a sphere centred on a point charge the field is normal everywhere. The radius cancels in the flux.',
      'ලක්ෂ්‍ය ආරෝපණය කේන්ද්‍රය වූ ගෝලයේ සැම තැනම ක්ෂේත්‍රය ලම්බය. ස්‍රාවය සෙවීමේදී අරය කැපේ.',
      'Φ = E(4πr²) = Q/ε₀',
    ],
    [
      'A Gaussian surface is an imaginary closed boundary. Its shape can change without changing the charge enclosed.',
      'ගවුස් පෘෂ්ඨය මනඃකල්පිත සංවෘත සීමාවකි. ඇතුළත ආරෝපණ වෙනස් නොකර හැඩය වෙනස් කළ හැක.',
    ],
    [
      'Count outward crossings positively and inward crossings negatively. A line that enters then leaves contributes zero net flux.',
      'පිටවන රේඛා ධන ලෙසත් ඇතුළුවන රේඛා ඍණ ලෙසත් ගන්න. ඇතුළු වී පිටවන රේඛාවක ශුද්ධ දායකත්වය ශූන්‍යය.',
    ],
    [
      'Sum only internal charges with their signs. An external charge changes the local field but contributes no net flux.',
      'ලකුණු සහිතව ඇතුළත ආරෝපණ පමණක් එකතු කරන්න. බාහිර ආරෝපණයක් ස්ථානීය ක්ෂේත්‍රය වෙනස් කළත් ශුද්ධ ස්‍රාවයට දායක නොවේ.',
      'Φ = (q₁ + q₂ + …)/ε₀',
    ],
    [
      'A surface inside an empty charged spherical shell encloses no charge. Outside, spherical symmetry gives the point-charge result.',
      'ආරෝපිත ගෝල කවචයේ හිස් ඇතුළත ගවුස් පෘෂ්ඨයට ආරෝපණ හසු නොවේ. පිටත ගෝල සමමිතියෙන් ලක්ෂ්‍ය ආරෝපණ ප්‍රතිඵලය ලැබේ.',
      'r < R ⇒ E = 0 • r > R ⇒ E = Q/(4πε₀r²)',
    ],
    [
      'The field jumps at the conductor surface. A uniformly charged insulating solid instead encloses charge proportional to volume.',
      'සන්නායක පෘෂ්ඨයේදී ක්ෂේත්‍රය හදිසියේ වෙනස් වේ. ඒකාකාරව ආරෝපිත පරිවාරක ගෝලය තුළ හසුවන ආරෝපණය පරිමාවට සමානුපාතිකය.',
      'qᵢₙ = Q(r/R)³ • E = kQr/R³',
    ],
    [
      'Read the radial field graph from the centre outwards. The inside straight line and outside inverse-square curve meet at the surface of a uniformly charged insulating ball.',
      'ඒකාකාරව ආරෝපිත පරිවාරක ගෝලයේ කේන්ද්‍රයේ සිට ක්ෂේත්‍ර ප්‍රස්තාරය කියවන්න. ඇතුළත සරල රේඛාව හා පිටත ප්‍රතිලෝම වර්ග වක්‍රය පෘෂ්ඨයේදී හමු වේ.',
      'E(R) = Q/(4πε₀R²)',
    ],
    [
      'A short cylinder crossing a thin sheet has two flat ends. The curved wall carries no flux. With equal fields at both ends the total flux is twice that through one end.',
      'තුනී තලය හරහා තැබූ කෙටි සිලින්ඩරයේ වක්‍ර පෘෂ්ඨයෙන් ස්‍රාවයක් නොයයි. දෙපස ක්ෂේත්‍ර සමාන නම් මුළු ස්‍රාවය එක් අගක ස්‍රාවය මෙන් දෙගුණයකි.',
      '2EA = σA/ε₀',
    ],
    [
      'At half the radius the Gaussian surface encloses one eighth of a uniformly distributed charge. It encloses no excess charge inside a solid conductor at equilibrium.',
      'අරයෙන් අඩක් වූ ගවුස් ගෝලයට ඒකාකාරව ව්‍යාප්ත ආරෝපණයෙන් අටෙන් එකක් හසු වේ. සමතුලිත ඝන සන්නායකය තුළ එයට අතිරික්ත ආරෝපණයක් හසු නොවේ.',
      'Q/8 = 1.25 μC',
    ],
    [
      'At twice the sphere radius the field is a quarter of its surface value. For concentric shells draw the Gaussian sphere through the observation point before summing charges.',
      'ගෝලයේ අරය මෙන් දෙගුණයක දුරකදී ක්ෂේත්‍රය පෘෂ්ඨ අගයෙන් හතරෙන් එකකි. ඒක කේන්ද්‍රීය කවච සඳහා ආරෝපණ එකතු කිරීමට පෙර අදාළ ලක්ෂ්‍යය හරහා ගවුස් ගෝලය අඳින්න.',
      'E(2R) = E(R)/4',
    ],
    [
      'For equal and opposite shell charges, the graph jumps up at the positive inner shell, decreases with distance and drops to zero at the outer shell.',
      'සමාන විශාලත්ව ඇති විරුද්ධ ආරෝපණ සඳහා ධන ඇතුළු කවචයේදී ප්‍රස්තාරය ඉහළ පැන, දුර සමඟ අඩුවී පිටත කවචයේදී ශුන්‍යයට වැටේ.',
      'Q₁ + Q₂ = 0',
    ],
    [
      'Use metres in the denominator. With a negative inner shell the radial component is negative between shells. Outside, its sign follows the total charge.',
      'හරයට දුර මීටරවලින් ගන්න. ඇතුළු කවචය ඍණ නම් කවච අතර අරීය සංරචකය ඍණය. පිටත ලකුණ මුළු ආරෝපණයේ ලකුණයි.',
      '15 cm = 0.15 m • −10 μC + 20 μC = +10 μC',
    ],
    [
      'Inside a hollow spherical conductor the field graph lies on the distance axis. Beyond it, doubling distance from the centre divides the field by four.',
      'හිස් ගෝලාකාර සන්නායකය ඇතුළත ක්ෂේත්‍ර ප්‍රස්තාරය දුර අක්ෂය මත පිහිටයි. පිටතදී කේන්ද්‍රයට දුර දෙගුණ කළ විට ක්ෂේත්‍රය හතරෙන් එක වේ.',
      'E ∝ 1/r²',
    ],
    [
      'For two shells draw separate Gaussian surfaces between them and outside both. Use the charge inside each surface in the flux equation.',
      'කවච දෙක අතර හා දෙකටම පිටත වෙන වෙනම ගවුස් පෘෂ්ඨ අඳින්න. එක් එක් පෘෂ්ඨය තුළ වූ ආරෝපණය එහි ස්‍රාව සමීකරණයට යොදන්න.',
      '4πr²E = Qᵢₙ/ε₀',
    ],
    [
      'In a solid insulating ball with uniform charge density, the radius of the Gaussian sphere determines the enclosed volume. At the centre all directions are equivalent.',
      'ඒකාකාර ආරෝපණ ඝනත්වයක් ඇති ඝන පරිවාරක ගෝලයක ගවුස් ගෝලයේ අරය අනුව හසුවන පරිමාව තීරණය වේ. කේන්ද්‍රයේ සියලු දිශා සමාන වේ.',
      'ρ = 3Q/(4πR³) • E(0) = 0',
    ],
    [
      'Substitute the enclosed volume charge into Gauss’s law. Dividing by surface area cancels two powers of the radius and leaves a linear field.',
      'හසුවන පරිමා ආරෝපණය ගවුස් නියමයට ආදේශ කරන්න. පෘෂ්ඨ වර්ගඵලයෙන් බෙදූ විට අරයේ වර්ගය කැපී ක්ෂේත්‍රය අරයට සමානුපාතික වේ.',
      '4πr²E = 4πr³ρ/(3ε₀) • E = ρr/(3ε₀)',
    ],
    [
      'Surface charge density is charge per area. The field is perpendicular to an infinite sheet and independent of distance. Reverse the arrows for negative charge.',
      'පෘෂ්ඨ ආරෝපණ ඝනත්වය යනු ඒකක වර්ගඵලයක ඇති ආරෝපණයයි. අනන්ත තලයේ ක්ෂේත්‍රය තලයට ලම්බය. එය දුර මත රඳා නොපවතී. ඍණ ආරෝපණයට ඊතල හරවන්න.',
      'σ = Q/A',
    ],
    [
      'Draw the field of each plate separately on both sides. Between opposite plates both arrows point from positive to negative. Outside, the arrows oppose.',
      'එක් එක් තහඩුවේ ක්ෂේත්‍රය දෙපස වෙන වෙනම අඳින්න. විරුද්ධ ආරෝපිත තහඩු අතර ඊතල දෙකම ධන සිට ඍණ දෙසටය. පිටතදී ඒවා ප්‍රතිවිරුද්ධය.',
      'E = σ/(2ε₀) + σ/(2ε₀)',
    ],
    [
      'At a cube centre all vertices are equally distant. To find potential add the signed corner charges first, then divide by half the body diagonal.',
      'ඝනකයේ ශීර්ෂ සියල්ල කේන්ද්‍රයෙන් සම දුරිනි. විභවය සඳහා ශීර්ෂ ආරෝපණ ලකුණු සහිතව එකතු කර අවකාශ විකර්ණයෙන් අඩකින් බෙදන්න.',
      'r = √3 a/2 • V = kΣqᵢ/r',
    ],
    [
      'For a charge at a cube corner assemble eight identical cubes around it. Symmetry divides the total flux equally between the cubes.',
      'ඝනකයක ශීර්ෂයේ ආරෝපණය වටා සමාන ඝනක අටක් සකසන්න. සමමිතිය නිසා මුළු ස්‍රාවය ඝනක අට අතර සමානව බෙදේ.',
      'Φ = q/(8ε₀)',
    ],
    [
      'For a fixed conductor, increasing its potential increases the stored charge proportionally. Convert prefixes to farads before calculating charge.',
      'දෙන ලද සන්නායකයක විභවය වැඩි වන විට ගබඩා වන ආරෝපණය සමානුපාතිකව වැඩි වේ. ආරෝපණය සෙවීමට පෙර ධාරිතාව ෆැරඩ්වලට හරවන්න.',
      '1 μF = 10⁻⁶ F • 1 nF = 10⁻⁹ F • 1 pF = 10⁻¹² F',
    ],
    [
      'The slope of charge against voltage gives capacitance. In a parallel-plate capacitor the plates carry equal amounts of opposite charge. Use the magnitude on one plate.',
      'විභව අන්තරයට එරෙහි ආරෝපණ ප්‍රස්තාරයේ අනුක්‍රමණය ධාරිතාවයි. සමාන්තර තහඩු දෙකේ සමාන හා විරුද්ධ ආරෝපණ ඇත. එක් තහඩුවක ආරෝපණ විශාලත්වය ගන්න.',
      'C = ΔQ/ΔV',
    ],
    [
      'Sliding one plate sideways reduces the overlap and hence capacitance. Doubling the separation at fixed overlap halves the capacitance.',
      'එක් තහඩුවක් පැත්තට ගෙන යන විට අතිච්ඡාදිත වර්ගඵලය හා ධාරිතාව අඩු වේ. වර්ගඵලය නියතව තබා පරතරය දෙගුණ කළ විට ධාරිතාව අඩක් වේ.',
      'C ∝ A • C ∝ 1/d',
    ],
    [
      'Between large plates the central field lines are parallel and evenly spaced. At the edges they curve outwards. The uniform-field approximation ignores this fringing.',
      'විශාල තහඩු අතර මැද ක්ෂේත්‍ර රේඛා සමාන්තර හා සම පරතර සහිතය. දාරවල ඒවා පිටතට වක් වේ. ඒකාකාර ක්ෂේත්‍ර ආසන්නයේදී මේ දාර ආචරණය නොසලකයි.',
      'V = Ed',
    ],
    [
      'Substituting the field between oppositely charged plates into the voltage formula gives the capacitance. The material in the gap determines the permittivity.',
      'විරුද්ධව ආරෝපිත තහඩු අතර ක්ෂේත්‍රය විභව අන්තර සමීකරණයට ආදේශ කළ විට ධාරිතාව ලැබේ. පරතරයේ ද්‍රව්‍යය පාරවේද්‍යතාව තීරණය කරයි.',
      'V = Qd/(εA) • C = Q/V = εA/d',
    ],
    [
      'With the battery connected, moving the plates apart reduces both charge and field. The battery maintains the voltage and receives the displaced charge.',
      'කෝෂය සම්බන්ධව තිබියදී තහඩු ඈත් කළ විට ආරෝපණය හා ක්ෂේත්‍රය අඩු වේ. විභව අන්තරය නියතව පවත්වන කෝෂයට ආරෝපණය ආපසු යයි.',
      'Q = εAV/d • E = V/d',
    ],
    [
      'After disconnecting the battery, the charge is trapped. With the same area and dielectric, increasing separation raises voltage linearly while the field remains constant.',
      'කෝෂය විසන්ධි කළ පසු ආරෝපණය නියතය. වර්ගඵලය හා පාරවිද්‍යුත් ද්‍රව්‍යය නොවෙනස්ව තහඩු ඈත් කළ විට විභව අන්තරය රේඛීයව වැඩි වන අතර ක්ෂේත්‍රය නියතය.',
      'V = Qd/(εA) • E = Q/(εA)',
    ],
    [
      'During charging the potential difference rises from zero. The work for a small additional charge is the instantaneous voltage times that charge. The triangular area gives total work.',
      'ආරෝපණයේදී විභව අන්තරය ශුන්‍යයේ සිට ඉහළ යයි. කුඩා ආරෝපණයක් එක් කිරීමට කරන කාර්යය එම මොහොතේ විභව අන්තරය හා එම ආරෝපණයේ ගුණිතයයි. ත්‍රිකෝණ වර්ගඵලය මුළු කාර්යයයි.',
      'dW = V dq • W = ½QV',
    ],
    [
      'When two isolated conductors touch, charge flows until their potentials agree. A larger sphere carries more charge at the same potential if the spheres are then far apart.',
      'හුදෙකලා සන්නායක දෙකක් ස්පර්ශ කළ විට විභව සමාන වන තෙක් ආරෝපණ ගලා යයි. ගෝල දුරින් තබා එකම විභවයේ පවත්වා ගත් විට විශාල ගෝලයේ වැඩි ආරෝපණයක් ඇත.',
      'Q₁ + Q₂ = Q₁′ + Q₂′',
    ],
    [
      'The capacitance of a lone conducting sphere follows from its surface potential relative to infinity. Doubling the radius doubles capacitance.',
      'හුදෙකලා සන්නායක ගෝලයක ධාරිතාව අනන්තයට සාපේක්ෂ පෘෂ්ඨ විභවයෙන් සොයාගත හැක. අරය දෙගුණ කළ විට ධාරිතාව දෙගුණ වේ.',
      'V = Q/(4πε₀R) • C = 4πε₀R',
    ],
    [
      'Compare potential and field graphs for a conductor. Inside, potential is constant and field is zero. Outside, field decreases more rapidly than potential.',
      'සන්නායකයේ විභව හා ක්ෂේත්‍ර ප්‍රස්තාර සසඳන්න. ඇතුළත විභවය නියතය, ක්ෂේත්‍රය ශුන්‍යය. පිටතදී විභවයට වඩා වේගයෙන් ක්ෂේත්‍රය අඩු වේ.',
      'V ∝ 1/r • E ∝ 1/r²',
    ],
    [
      'Place a positive charge in a closed cavity of an initially neutral isolated conductor. An equal negative charge is induced on the inner wall and an equal positive charge on the outer wall.',
      'මුලදී උදාසීන හුදෙකලා සන්නායකයක සංවෘත කුහරය තුළ ධන ආරෝපණයක් තබන්න. ඇතුළු බිත්තියේ සමාන ඍණ ආරෝපණයක් හා පිටත සමාන ධන ආරෝපණයක් ප්‍රේරණය වේ.',
      'Qᵢₙ = −q • Qₒᵤₜ = +q',
    ],
    [
      'At a sharp point the radius of curvature is small and the surface field can be large. A sufficiently strong field ionises the surrounding air and permits discharge.',
      'තියුණු තුඩක වක්‍රතා අරය කුඩා නිසා පෘෂ්ඨ ක්ෂේත්‍රය විශාල විය හැක. ප්‍රබල ක්ෂේත්‍රයක් අවට වාතය අයනීකරණය කර විසර්ජනයට ඉඩ සලසයි.',
    ],
    [
      'Read the field from the negative slope of the potential graph. A flat segment corresponds to zero field. A straight descending segment gives constant positive field.',
      'විභව ප්‍රස්තාරයේ අනුක්‍රමණයේ ඍණ අගයෙන් ක්ෂේත්‍රය කියවන්න. තිරස් කොටසේ ක්ෂේත්‍රය ශුන්‍යය. පහළ බසින සරල රේඛාවෙන් නියත ධන ක්ෂේත්‍රයක් දැක්වේ.',
      'Eₓ = −ΔV/Δx',
    ],
    [
      'In a series chain the voltage drops add. Since each capacitor carries the same charge magnitude, the smallest capacitance takes the largest voltage.',
      'ශ්‍රේණිගත ධාරිත්‍රකවල විභව අන්තර එකතු වේ. එක් එක් ධාරිත්‍රකයේ ආරෝපණ විශාලත්වය සමාන බැවින් කුඩාම ධාරිතාවට වැඩිම විභව අන්තරය ලැබේ.',
      'V = Q/C₁ + Q/C₂ • Cₛ = C₁C₂/(C₁ + C₂)',
    ],
    [
      'Trace the two common terminals of a network. Even if drawn as a diamond, capacitors connected across the same two terminals are parallel.',
      'පරිපථයේ පොදු අග්‍ර දෙක හඳුනාගන්න. රොම්බසයක් ලෙස ඇඳ තිබුණත් එකම අග්‍ර දෙක අතර සම්බන්ධ ධාරිත්‍රක සමාන්තරගතය.',
      'Q = (C₁ + C₂ + C₃)V',
    ],
    [
      'In a stack of alternating plates every adjacent pair forms a parallel branch. Count gaps, then multiply the capacitance of one gap by their number.',
      'මාරුවෙන් මාරුවට සම්බන්ධ කළ තහඩු ගොනුවක යාබද තහඩු යුගලයක් බැගින් සමාන්තර ශාඛාවක් සාදයි. පරතර ගණනින් එක් පරතරයක ධාරිතාව ගුණ කරන්න.',
      'C = (n − 1)εA/d',
    ],
  ],
  electronics: [
    [
      'Conductors, semiconductors and insulators differ in electrical conductivity. Heating a pure semiconductor produces extra mobile charges and its resistance falls.',
      'සන්නායක, අර්ධ සන්නායක හා පරිවාරකවල සන්නායකතා වෙනස්ය. පිරිසිදු අර්ධ සන්නායකයක් රත් කළ විට නිදහස් වාහක වැඩි වී ප්‍රතිරෝධය අඩු වේ.',
      'σ = 1/ρ',
    ],
    [
      'Each silicon atom shares four outer electrons with neighbouring atoms. At very low temperatures the covalent bonds leave almost no free carriers.',
      'සිලිකන් පරමාණුවක් බාහිර ඉලෙක්ට්‍රෝන හතරක් හවුලේ භාවිත කරයි. ඉතා අඩු උෂ්ණත්වවලදී නිදහස් වාහක ඉතා අල්පය.',
    ],
    [
      'Thermal energy can free a bonded electron. The vacancy behaves like a positive charge as neighbouring electrons successively fill it. Electrons and holes drift in opposite directions.',
      'තාපයෙන් බන්ධිත ඉලෙක්ට්‍රෝනයක් නිදහස් වී ධන ආරෝපණයක් සේ හැසිරෙන කුහරයක් ඉතිරි වේ. දෙවර්ගය විරුද්ධ දිශාවලට ගමන් කරයි.',
    ],
    [
      'Generation creates electron and hole pairs. Recombination removes pairs. In a pure semiconductor at equilibrium their concentrations are equal.',
      'ජනනයේදී ඉලෙක්ට්‍රෝන හා කුහර යුගල සෑදේ. ප්‍රතිසංයෝජනයේදී ඒවා නැති වේ. නිසඟ අර්ධ සන්නායකයක සමතුලිතයේදී සාන්ද්‍රණ සමානය.',
      'n = p = nᵢ • I = Iₑ + Iₕ',
    ],
    [
      'A donor atom with five outer electrons forms four bonds in silicon. The weakly bound fifth electron becomes mobile. The remaining positive ion is fixed.',
      'පංචසංයුජ දායක පරමාණුවක බන්ධන හතරක් සෑදේ. පස්වන ඉලෙක්ට්‍රෝනය නිදහස් වී ස්ථිර ධන අයනයක් ඉතිරි වේ.',
      'n > p • Iₑ > Iₕ',
    ],
    [
      'An impurity with three outer electrons leaves an incomplete bond. It accepts an electron and leaves a mobile hole. The material remains electrically neutral.',
      'ත්‍රිසංයුජ අපද්‍රව්‍ය පරමාණුව ඉලෙක්ට්‍රෝනයක් ලබා ගත් විට චලනය විය හැකි කුහරයක් ඉතිරි වේ. මුළු ද්‍රව්‍යය උදාසීනය.',
      'p > n • Iₕ > Iₑ',
    ],
    [
      'Join regions of opposite conductivity in one crystal. Electrons diffuse towards the region rich in holes and holes move the other way. Recombination exposes fixed ions.',
      'එකම ස්ඵටිකයේ p හා n ප්‍රදේශ අතර ඉලෙක්ට්‍රෝන හා කුහර ප්‍රතිවිරුද්ධ දිශාවලට විසරණය වේ. ප්‍රතිසංයෝජනයෙන් ස්ථිර අයන අනාවරණය වේ.',
    ],
    [
      'The positive donor ions and negative acceptor ions create an electric field across the depletion region. The field opposes further diffusion.',
      'ධන දායක හා ඍණ ප්‍රතිග්‍රාහක අයන නිසා හායිත කලාපයේ ඇති වන විද්‍යුත් ක්ෂේත්‍රය තවදුරටත් විසරණයට විරුද්ධ වේ.',
      'E direction → n to p',
    ],
    [
      'Plot charge density, field strength and potential across the junction. The field is strongest near the junction. In equilibrium drift and diffusion currents cancel.',
      'සන්ධිය අසල ක්ෂේත්‍රය ප්‍රබලමය. ආරෝපණ ඝනත්වය හා විභවය ප්‍රස්තාරගත කරන්න. සමතුලිතයේදී ප්ලාවිත හා විසරණ ධාරා තුලනය වේ.',
      'Iₙₑₜ = Iᵈʳⁱᶠᵗ + Iᵈⁱᶠᶠ = 0',
    ],
    [
      'Connect the positive supply to the region rich in holes. The potential barrier falls and the depletion layer narrows. Majority carriers cross more easily.',
      'p පැත්තට ධන අග්‍රය යෙදූ විට විභව බාධකය පහළ යයි. හායිත ස්තරය පටු වී බහුතර වාහක පහසුවෙන් ගමන් කරයි.',
      'Vᵦ′ = Vᵦ − V',
    ],
    [
      'Germanium conducts appreciably at a smaller forward voltage than silicon. Reversing the supply increases the barrier and widens the depletion layer.',
      'ජර්මේනියම් සඳහා අවශ්‍ය පෙර නැඹුරු වෝල්ටීයතාව සිලිකන්වලට වඩා අඩුය. පසු නැඹුරුවෙන් බාධකය ඉහළ ගොස් හායිත ස්තරය පළල් වේ.',
      'Ge ≈ 0.3 V • Si ≈ 0.7 V',
    ],
    [
      'Reverse current comes mainly from minority carriers. It remains small until breakdown when a large reverse current can flow. Limit the current with a series resistor.',
      'සුළුතර වාහක නිසා ඇති කුඩා පසු ධාරාව බිඳවැටීමේදී විශාල වේ. ශ්‍රේණිගත ප්‍රතිරෝධකයකින් එය සීමා කරන්න.',
    ],
    [
      'Connect the ammeter in series and voltmeter across the diode. Vary the supply with the sliding contact. Record forward and reverse readings on suitable current scales.',
      'ඇමීටරය ශ්‍රේණිගතව හා වෝල්ට්මීටරය ඩයෝඩයට සමාන්තරව යොදන්න. සැපයුම වෙනස් කර පෙර හා පසු නැඹුරු පාඨාංක ගන්න.',
      'R = V/I • r ≈ ΔV/ΔI',
    ],
    [
      'A diode has a nonlinear current characteristic. The resistance at a point differs from the small signal resistance determined using the tangent.',
      'ඩයෝඩයේ ධාරා ලාක්ෂණිකය රේඛීය නොවේ. ලක්ෂ්‍යයක ස්ථිතික ප්‍රතිරෝධය හා ස්පර්ශකයෙන් ලැබෙන ගතික ප්‍රතිරෝධය සසඳන්න.',
      'r = 1/(dI/dV)',
    ],
    [
      'Identify the striped end of the diode as the cathode. In a rectifier the transformer changes the alternating voltage and the diode determines the direction of load current.',
      'ඉර සහිත අග කැතෝඩයයි. සෘජුකාරකයේ පරිණාමකය ප්‍රත්‍යාවර්ත වෝල්ටීයතාව වෙනස් කරයි. ඩයෝඩය භාර ධාරාවේ දිශාව තීරණය කරයි.',
      'V₂/V₁ = N₂/N₁',
    ],
    [
      'A single diode conducts on one half of each cycle and blocks the other half. The load voltage consists of separated pulses with the same period as the input.',
      'තනි ඩයෝඩය එක් අර්ධ චක්‍රයක් පමණක් සන්නයනය කරයි. භාරයට ලැබෙන ස්පන්දවල ආවර්ත කාලය ආදානයට සමානය.',
      'Vₚ = √2 Vᵣₘₛ • fₒ = fᵢ',
    ],
    [
      'A capacitor across the load charges near the crest and discharges through the resistor between crests. In a bridge two opposite diodes conduct during each half cycle.',
      'භාරයට සමාන්තර ධාරිත්‍රකය ශිඛරයේදී ආරෝපණය වී ශිඛර අතරදී විසර්ජනය වේ. සේතුවේ එක් අර්ධ චක්‍රයකදී ප්‍රතිවිරුද්ධ ඩයෝඩ දෙකක් සන්නයනය කරයි.',
      'τ = RC',
    ],
    [
      'The second pair of bridge diodes reverses the connection on the negative half cycle. Both halves drive current the same way through the load.',
      'ඍණ අර්ධ චක්‍රයේදී සේතුවේ අනෙක් ඩයෝඩ යුගලය ක්‍රියා කරයි. අර්ධ චක්‍ර දෙකේම භාර ධාරාව එකම දිශාවටය.',
      'fₒ = 2fᵢ • Vₒₚ ≈ Vᵢₚ − 2Vᴅ',
    ],
    [
      'The full wave output has less time to fall between peaks. A transformer with a centre tap and two diodes can also give a full wave output.',
      'පූර්ණ තරංගයේ ශිඛර අතර කාලය අඩුය. මධ්‍ය අග්‍රයක් සහිත පරිණාමකයකින් හා ඩයෝඩ දෙකකින් ද පූර්ණ තරංග සෘජුකරණය කළ හැකිය.',
      'Δt ≈ 1/(2f) • ΔV ≈ IΔt/C',
    ],
    [
      'Increasing capacitance or reducing load current decreases ripple. A light emitting diode releases energy as light during forward conduction and requires current limitation.',
      'ධාරිතාව වැඩි කිරීමෙන් හෝ භාර ධාරාව අඩු කිරීමෙන් රැළිති අඩු වේ. පෙර නැඹුරු ආලෝක විමෝචක ඩයෝඩයේ ධාරාව සීමා කළ යුතුය.',
      'R = (Vₛ − Vꜰ)/I',
    ],
    [
      'The longer lead of a typical new light emitting diode is the anode. A Zener diode is normally connected in reverse for voltage regulation.',
      'නව LED එකක දිගු අග්‍රය සාමාන්‍යයෙන් ඇනෝඩයයි. වෝල්ටීයතා නියාමනයට සෙනර් ඩයෝඩය පසු නැඹුරු කරයි.',
    ],
    [
      'At the reverse breakdown knee a large change of current causes only a small voltage change. Place the Zener across the load and a resistor in series with the supply.',
      'බිඳවැටීම අසල විශාල ධාරා වෙනසකට විභව වෙනස කුඩාය. සෙනරය භාරයට සමාන්තරව ද ප්‍රතිරෝධකය සැපයුමට ශ්‍රේණිගතව ද යොදන්න.',
      'Vₒ ≈ V𝓏',
    ],
    [
      'The series current divides between the load and the regulator. Check both the minimum current needed for regulation and the maximum current allowed by the power rating.',
      'සැපයුම් ධාරාව භාරය හා සෙනරය අතර බෙදේ. නියාමනයට අවශ්‍ය අවම ධාරාව හා ජව සීමාවෙන් ලැබෙන උපරිම ධාරාව පරීක්ෂා කරන්න.',
      'Iₛ = (Vₛ − V𝓏)/Rₛ • I𝓏 = Iₛ − Iᴸ • I𝓏ₘₐₓ = Pₘₐₓ/V𝓏',
    ],
    [
      'With an eighteen volt supply and a twelve volt regulator the series resistor drops six volts. A one hundred ohm resistor carries sixty milliamperes. Subtract load current to find diode current.',
      '18 V සැපයුමෙන් 12 V නියාමනයට 100 Ω ප්‍රතිරෝධකයේ 6 V වැටේ. 60 mA වලින් භාර ධාරාව අඩු කළ විට සෙනර් ධාරාව ලැබේ.',
      'Iₛ = (18 − 12)/100 = 60 mA • Iᴸ = 12/Rᴸ',
    ],
    [
      'The greatest diode power occurs when the load is disconnected. For each series circuit first determine the polarity and then subtract the forward drop if the diode conducts.',
      'භාරය ඉවත් කළ විට සෙනර් ජවය උපරිමය. ශ්‍රේණි පරිපථවල ධ්‍රැවීයතාව සලකා සන්නයනය වන ඩයෝඩයේ විභව බැස්ම අඩු කරන්න.',
      'Pₘₐₓ = 12 × 0.060 = 0.72 W • I = (Vₛ − Vᴅ)/R',
    ],
    [
      'Compare an ideal forward diode with a short circuit. A reverse biased diode behaves as an open switch. Plot the two limiting branches on the current–voltage axes.',
      'පරිපූර්ණ ඩයෝඩය පෙර නැඹුරුවේදී ලුහුවත් පරිපථයකි. පසු නැඹුරුවේදී විවෘත ස්විචයකි. ධාරා හා වෝල්ටීයතා අක්ෂ මත අතු දෙක අඳින්න.',
      'V = 0 • I = E/R • I = 0',
    ],
    [
      'Calculate the current through the series resistor first for an ideal diode and then allowing for the silicon junction drop. Reversing the diode leaves the supply voltage across it.',
      'පළමුව පරිපූර්ණ ඩයෝඩයක් සඳහා ද පසුව සිලිකන් සන්ධියේ විභව බැස්ම සමඟ ද ධාරාව සොයන්න. ඩයෝඩය හැරවූ විට මුළු සැපයුම එය හරහා පවතී.',
      '12/100 = 120 mA • (12 − 0.7)/100 = 113 mA',
    ],
    [
      'Take the lower terminal as zero potential and follow each branch of the diode network. Subtract the endpoint potentials in the indicated order to find the meter reading.',
      'පහළ අග්‍රයේ විභවය ශූන්‍ය ලෙස ගෙන එක් එක් ශාඛාව අනුගමනය කරන්න. මීටරයේ අග්‍ර පිළිවෙළට විභව අඩු කරන්න.',
      'Vₐᵦ = Vₐ − Vᵦ',
    ],
    [
      'A bipolar transistor has an emitter, a thin base and a collector. The emitter arrow points out for an NPN transistor and in for a PNP transistor.',
      'ද්විධ්‍රැව ට්‍රාන්සිස්ටරයේ විමෝචකය, තුනී පාදම හා සංග්‍රාහකය ඇත. විමෝචක ඊතලය NPN හි පිටතටත් PNP හි ඇතුළටත් යොමු වේ.',
    ],
    [
      'Forward bias the emitter junction and reverse bias the collector junction. Reverse both battery polarities when replacing the NPN device by a PNP device.',
      'විමෝචක සන්ධිය පෙර නැඹුරු කර සංග්‍රාහක සන්ධිය පසු නැඹුරු කරන්න. PNP සඳහා බැටරි දෙකේම ධ්‍රැව මාරු කරන්න.',
      'Vᴄ > Vʙ > Vᴇ',
    ],
    [
      'Most carriers injected into the thin base reach the collector. Recombination accounts for the small base current. The three conventional currents balance at the transistor.',
      'පාදමට එන වාහකවලින් බහුතරය සංග්‍රාහකයට යයි. ප්‍රතිසංයෝජනයෙන් කුඩා පාදම ධාරාවක් ඇති වේ. ධාරා තුන තුලනය වේ.',
      'Iᴇ = Iʙ + Iᴄ',
    ],
    [
      'The common terminal belongs to both input and output loops. In a common base circuit the emitter supplies the input and the collector gives the output.',
      'පොදු අග්‍රය ආදාන හා ප්‍රතිදාන පුඩු දෙකටම අයත්ය. පොදු පාදම ක්‍රමයේ ආදානය විමෝචකයටත් ප්‍රතිදානය සංග්‍රාහකයටත් සම්බන්ධය.',
    ],
    [
      'In a common emitter circuit the base current controls the collector current. Trace each supply back to the shared emitter for both transistor polarities.',
      'පොදු විමෝචක ක්‍රමයේ පාදම ධාරාවෙන් සංග්‍රාහක ධාරාව පාලනය වේ. සැපයුම් දෙකේම මාර්ග පොදු විමෝචකය දක්වා සලකන්න.',
      'β = Iᴄ/Iʙ',
    ],
    [
      'In a common collector circuit the signal enters through the base and the load is in the emitter circuit. The output follows changes of base potential.',
      'පොදු සංග්‍රාහක ක්‍රමයේ සංඥාව පාදමට යෙදේ. විමෝචක භාරයේ ප්‍රතිදානය පාදම විභවයේ වෙනස්වීම් අනුගමනය කරයි.',
      'Iᴇ/Iʙ = 1 + β',
    ],
    [
      'Follow injected carriers across the two junctions. Dividing the collector current by the emitter current gives a gain slightly below unity.',
      'සන්ධි දෙක හරහා වාහක ගමන සලකන්න. සංග්‍රාහක ධාරාව විමෝචක ධාරාවෙන් බෙදූ විට ලැබෙන ලාභය එකට මඳක් අඩුය.',
      'α = Iᴄ/Iᴇ • β = α/(1 − α)',
    ],
    [
      'Use separate variable supplies and meters to measure the input characteristic. Hold the collector voltage fixed and plot base current against base voltage.',
      'සංග්‍රාහක විභවය නියතව තබා වෙනම සැපයුම් හා මීටර මගින් පාදම ධාරාව පාදම විභවයට එරෙහිව ප්‍රස්තාරගත කරන්න.',
      'Vʙᴇ ≈ 0.7 V',
    ],
    [
      'Keep the base current constant for each output curve. At low collector voltage the current rises steeply. Beyond the knee it changes little until breakdown.',
      'එක් ප්‍රතිදාන වක්‍රයක පාදම ධාරාව නියතය. සංග්‍රාහක ධාරාව මුලදී ශීඝ්‍රයෙන් වැඩි වී පසුව බිඳවැටීම තෙක් මඳක් වෙනස් වේ.',
    ],
    [
      'Read the current gain from the gradient of the collector current versus base current graph. Use the same units on both axes.',
      'අක්ෂ දෙකටම එකම ඒකක යොදා සංග්‍රාහක ධාරාව හා පාදම ධාරාව අතර ප්‍රස්තාරයේ අනුක්‍රමණයෙන් ධාරා ලාභය සොයන්න.',
      'β = ΔIᴄ/ΔIʙ',
    ],
    [
      'A small alternating base current produces a larger alternating collector current in the active region. Use the slope of the transfer curve to compare amplitudes.',
      'සක්‍රිය කලාපයේ කුඩා ප්‍රත්‍යාවර්ත පාදම ධාරාවෙන් විශාල ප්‍රත්‍යාවර්ත සංග්‍රාහක ධාරාවක් ලැබේ. අනුක්‍රමණයෙන් විස්තාර සසඳන්න.',
      'ΔIᴄ = βΔIʙ',
    ],
    [
      'A negative input half cycle can take the transistor into cut-off. Add a steady bias so that both halves remain on the straight part of the characteristic.',
      'ඍණ අර්ධ චක්‍රයේදී ධාරාව කපා හැරිය හැකිය. අර්ධ දෙකම රේඛීය කොටසේ තැබීමට ස්ථිර නැඹුරුවක් යොදන්න.',
    ],
    [
      'The base resistor supplies the steady bias current. The collector resistor converts changes of current into opposite changes of output voltage.',
      'පාදම ප්‍රතිරෝධකයෙන් ස්ථිර නැඹුරු ධාරාව ලැබේ. සංග්‍රාහක ප්‍රතිරෝධකය නිසා ධාරා වෙනසට ප්‍රතිවිරුද්ධව ප්‍රතිදාන විභවය වෙනස් වේ.',
      'Vᴄᴇ = Vᴄᴄ − IᴄRᴄ • Vʙᴇ = Vᴄᴄ − IʙRʙ',
    ],
    [
      'Set the collector halfway up the supply range for a symmetric swing. Calculate the base current from the gain before choosing the base resistor.',
      'සමමිතික ප්‍රතිදානයට සංග්‍රාහක විභවය සැපයුමෙන් අඩක් කරන්න. ලාභයෙන් පාදම ධාරාව සොයා ප්‍රතිරෝධකය තෝරන්න.',
      'Vᴄᴄ = 12 V • Vᴄ = 6 V • Iᴄ = 10 mA • Rᴄ = 600 Ω • β = 100 • Rʙ = 113 kΩ',
    ],
    [
      'The voltage divider fixes the base potential and the emitter resistor stabilises the current. Include the junction drop when finding the emitter potential.',
      'විභව බෙදුම පාදම විභවය නියම කරයි. විමෝචක ප්‍රතිරෝධකය ධාරාව ස්ථායී කරයි. විමෝචක විභවයට සන්ධි බැස්ම සලකන්න.',
      'Vᴇ = Vʙ − 0.7 V • Vʙ ≈ VᴄᴄR₂/(R₁ + R₂)',
    ],
    [
      'For the divider design, allow for the base current in the emitter lead. Estimate the divider resistances with a current much larger than the base current.',
      'විමෝචක ධාරාවට පාදම ධාරාව ද ඇතුළත්ය. බෙදුමේ ධාරාව පාදම ධාරාවට වඩා බොහෝ වැඩි ලෙස ගෙන ප්‍රතිරෝධ සොයන්න.',
      'Iʙ = 1 μA • Iᴄ = 100 μA • Iᴇ = 101 μA • R₁ ≈ 515 kΩ • R₂ ≈ 85 kΩ • Rᴄ = 60 kΩ • Rᴇ ≈ 9.9 kΩ',
    ],
    [
      'The input coupling capacitor superposes the signal on the base bias. The output capacitor passes the amplified variation to the load while blocking the steady collector potential.',
      'ආදාන ධාරිත්‍රකය නැඹුරුවට සංඥාව එක් කරයි. ප්‍රතිදාන ධාරිත්‍රකය ස්ථිර විභවය අවහිර කර වර්ධිත සංඥාව භාරයට දෙයි.',
    ],
    [
      'Trace the input, base voltage, base current and collector current on a common time axis. A peak of collector current corresponds to a minimum of collector potential.',
      'එකම කාල අක්ෂය මත වක්‍ර අඳින්න. සංග්‍රාහක ධාරාව උපරිම විට එහි විභවය අවමය.',
      'ΔVᴄ = −RᴄΔIᴄ',
    ],
    [
      'Removing the steady component leaves an inverted alternating output. In switching operation a zero base drive cuts off the collector current and leaves the output high.',
      'ස්ථිර කොටස ඉවත් කළ විට ප්‍රතිදානය ප්‍රතිලෝමය. පාදම ධාරාව ශූන්‍ය විට ප්‍රතිදානය ඉහළය.',
      'Vᵢ = 0 ⇒ Iᴄ ≈ 0 ⇒ Vₒ ≈ Vᴄᴄ',
    ],
    [
      'A sufficiently large positive input drives the transistor into saturation. The collector behaves like a closed switch. The input and output square pulses have opposite levels.',
      'විශාල ධන ආදානයකින් සන්තෘප්ත වූ ට්‍රාන්සිස්ටරය වැසූ ස්විචයකි. ස්පන්ද මට්ටම් ප්‍රතිවිරුද්ධය.',
      'Vₒ ≈ 0.1 V • Iᴄ ≈ (Vᴄᴄ − 0.1 V)/Rᴄ',
    ],
    [
      'Read the transition region on the voltage transfer graph. Compare the collector current predicted by the gain with the maximum current the load can supply.',
      'ලාභයෙන් ලැබෙන සංග්‍රාහක ධාරාව භාරයෙන් සීමා වන උපරිම ධාරාව සමඟ සසඳන්න.',
      'Iʙ = (5 − 0.7)/(430 × 10³) = 10 μA • β = 100 ⇒ βIʙ = 1 mA',
    ],
    [
      'An integrated circuit combines components on a semiconductor chip. Identify the orientation mark before numbering the pins of the dual row package.',
      'සංගෘහිත පරිපථයේ උපාංග එකම චිපයක ඇත. දිශා සලකුණ අනුව අග්‍ර අංක කරන්න.',
    ],
    [
      'The operational amplifier has two inputs, one output and two supply terminals. Ideally it draws no input current and has very large differential gain.',
      'පරිපූර්ණ කාරකාත්මක වර්ධකයේ ආදාන ධාරා ශූන්‍යය. අවකල ලාභය ඉතා විශාලය.',
      'Vₒ = A(V₊ − V₋)',
    ],
    [
      'Ground one input and apply a small sinusoidal signal to the other. The output is in phase at the positive input and inverted at the negative input.',
      'එක් ආදානයක් භූගත කරන්න. ධන ආදානයට සමකලාවෙන් ද ඍණ ආදානයට ප්‍රතිකලාවෙන් ද ප්‍රතිදානය ලැබේ.',
    ],
    [
      'The open loop transfer graph has a narrow linear region between the two saturation levels. Equal inputs give zero ideal output.',
      'විවෘත පුඩුවේ සන්තෘප්ත මට්ටම් අතර රේඛීය පරාසය පටුය. සමාන ආදානවලට ප්‍රතිදානය ශූන්‍යය.',
      'ΔV = V₊ − V₋ • Vₒ = ±Vₛₐₜ',
    ],
    [
      'The steeper the transfer line, the smaller the differential voltage needed to reach saturation. Negative feedback reduces the gain and extends the linear input range.',
      'ඍණ ප්‍රතිපෝෂණයෙන් ලාභය අඩු වී රේඛීය ආදාන පරාසය වැඩි වේ.',
      'A = ΔVₒ/ΔVᵢ',
    ],
    [
      'In the non-inverting amplifier the divider returns part of the output to the negative input. With effective feedback the two input potentials are nearly equal.',
      'අප්‍රතිලෝම වර්ධකයේ ප්‍රතිදානයෙන් කොටසක් ඍණ ආදානයට යැවේ. ආදාන විභව ආසන්නව සමානය.',
      'V₋ = VₒR₁/(R₁ + R₂) ≈ Vᵢ',
    ],
    [
      'For an inverting amplifier the summing point stays near zero. The same current passes through the input and feedback resistors.',
      'ප්‍රතිලෝම වර්ධකයේ එකතු කිරීමේ ලක්ෂ්‍යය අතථ්‍ය භූමියකි. ප්‍රතිරෝධක දෙකේම එකම ධාරාව ගලයි.',
      'A₊ = 1 + R₂/R₁ • Vᵢ/R₁ = −Vₒ/R₂ • A₋ = −R₂/R₁',
    ],
    [
      'An analogue signal follows continuous variations of a physical quantity. A digital pulse train uses discrete levels over successive time intervals.',
      'ප්‍රතිසම සංඥාව අඛණ්ඩව වෙනස් වේ. අංකිත සංඥාවේ වෙන් වූ මට්ටම් ඇත.',
    ],
    [
      'Assign high and low voltage ranges to binary digits. A voltage in the gap between the ranges has no guaranteed logic value.',
      'ද්විමය අගයන්ට ඉහළ හා පහළ වෝල්ටීයතා පරාස යොදයි. අතරමැදි අගය අවිනිශ්චිතය.',
      '0, 1 • 2³ = 8',
    ],
    [
      'An inverter reverses its input. Parallel switches illustrate the OR operation because either closed path lights the lamp.',
      'NOT මගින් ආදානය පෙරළේ. සමාන්තර ස්විච දෙකෙන් එකක් වැසීම OR ක්‍රියාව පෙන්වයි.',
      'A = 01 ⇒ ¬A = 10 • AB = 00,01,10,11 ⇒ A + B = 0111',
    ],
    [
      'Series switches require both inputs. Invert the OR or AND output to form the corresponding negative gate.',
      'ශ්‍රේණි ස්විච දෙකම වැසිය යුතුය. AND හා OR ප්‍රතිදාන පෙරළා NAND හා NOR ලබාගන්න.',
      'AND = 0001 • NOR = 1000 • NAND = 1110',
    ],
    [
      'Exclusive OR is high only for unequal inputs. Evaluate intermediate signals before filling the final column for a combination of gates.',
      'XOR ප්‍රතිදානය ඉහළ වන්නේ ආදාන අසමාන විට පමණි. අතරමැදි ප්‍රතිදාන පළමුව සොයන්න.',
      'A ⊕ B = ¬AB + A¬B • 0110',
    ],
    [
      'Move inversions through the logic network by exchanging AND and OR. Joining the inputs of a NAND gate gives an inverter.',
      'ඩි මෝගන් නියමයෙන් AND හා OR මාරු කරන්න. NAND ආදාන එක් කළ විට NOT ලැබේ.',
      '¬(AB) = ¬A + ¬B • ¬(A + B) = ¬A¬B',
    ],
    [
      'For each row giving a high output form a product containing every input. Combine the products with OR to construct the required circuit.',
      'ප්‍රතිදානය එක වන පේළිවල ආදාන ගුණිත OR මගින් එක් කරන්න.',
      '¬A¬B + AB = ¬(A ⊕ B)',
    ],
    [
      'Reduce the three input truth table by pairing terms that differ in only one variable. The final output follows the third input alone.',
      'එක් විචල්‍යයකින් පමණක් වෙනස් පද යුගල කළ විට තෙවන ආදානය පමණක් ඉතිරි වේ.',
      'ABC + A¬BC + ¬ABC + ¬A¬BC = C',
    ],
    [
      'Read the pulse levels at each transition and apply the gate truth table interval by interval. For the amplifier exercise calculate the difference of the input voltages first.',
      'එක් එක් කාල අන්තරයට සත්‍යතා වගුව යොදන්න. වර්ධකයට ආදාන විභව වෙනස සොයන්න.',
    ],
    [
      'Use the slope of the central part of the transfer graph to obtain the gain. Limit the calculated output to the horizontal portions at either end.',
      'මැද කොටසේ අනුක්‍රමණයෙන් ලාභය සොයා තිරස් කොටස්වල අගයන්ට ප්‍රතිදානය සීමා කරන්න.',
      'A = ΔVₒ/Δ(V₊ − V₋)',
    ],
    [
      'The variable resistor sets the comparator threshold. Compare the two divider potentials to determine whether the output can forward bias the lamp diode.',
      'විචල්‍ය ප්‍රතිරෝධකයෙන් සංසන්දක සීමාව සකසන්න. බෙදුම් විභව අනුව LED නැඹුරුව සොයන්න.',
      '6 × 20/30 = 4 V • 6 × 10/30 = 2 V',
    ],
    [
      'As the variable input crosses the fixed reference the comparator changes between opposite saturation levels. Check the sign at both ends of the adjustment range.',
      'ආදානය යොමු විභවය පසු කරන විට සංසන්දකය අනෙක් සන්තෘප්ත මට්ටමට මාරු වේ.',
      'V₊ > V₋ ⇒ Vₒ > 0',
    ],
    [
      'Identify which input receives the signal before selecting the feedback resistor. A non-inverting design requires one less unit in the resistance ratio than the specified gain.',
      'අප්‍රතිලෝම වර්ධකයේ ප්‍රතිපෝෂණ ප්‍රතිරෝධ අනුපාතය අවශ්‍ය ලාභයට වඩා එකක් අඩුය.',
      'R₂ = (Aᵥ − 1)R₁',
    ],
    [
      'An inverted sine wave has negative gain. Compare corresponding peak voltages and choose the feedback resistance for that magnitude.',
      'ප්‍රතිලෝම සයිනාකාර තරංගයේ ලාභය ඍණය. ශිඛර අනුපාතයෙන් ප්‍රතිපෝෂණ ප්‍රතිරෝධය තෝරන්න.',
      'Aᵥ = −R₂/R₁ • R₂ = 100 kΩ • R₁ = 10 kΩ • 0.2 V → −2 V',
    ],
    [
      'Calculate the theoretical positive and negative peaks separately. Any portion exceeding a supply limit becomes flat in the output sketch.',
      'ධන හා ඍණ ශිඛර වෙන වෙනම සොයන්න. සැපයුම් සීමා ඉක්මවන කොටස් සමතලා වේ.',
      'Vₒ = A(V₊ − V₋)',
    ],
    [
      'The exercise booklet begins here. Its cover illustrates electronic components and applications. The diode questions start on the following page.',
      'ඉලෙක්ට්‍රොනික අභ්‍යාස පොතේ කවරයයි. ඩයෝඩ ප්‍රශ්න ඊළඟ පිටුවෙන් ඇරඹේ.',
    ],
    [
      'For each series diode combination mark the conducting half cycle. Oppositely connected ideal diodes in series block both directions.',
      'ප්‍රතිවිරුද්ධව ශ්‍රේණිගත කළ පරිපූර්ණ ඩයෝඩ දෙකෙන් අර්ධ චක්‍ර දෙකම අවහිර වේ.',
    ],
    [
      'Test the polarity across every diode before simplifying the resistor networks. In a bridge, identify the pair that conducts for each supply polarity.',
      'එක් එක් ඩයෝඩයේ ධ්‍රැවීයතාව අනුව සේතුවේ සන්නයනය වන යුගලය තෝරන්න.',
    ],
    [
      'A bridge reverses the negative half cycle across the load. Compare this trace with a single diode and with a circuit that limits the peaks.',
      'සේතුවෙන් ඍණ අර්ධය පෙරළේ. භාර තරංගය තනි ඩයෝඩයේ හා ශිඛර සීමකයේ තරංග සමඟ සසඳන්න.',
      'fₒ = 2fᵢ',
    ],
    [
      'For the regulator questions find the series current and the load current separately. The reverse biased regulating diode carries their difference.',
      'ශ්‍රේණි ධාරාවෙන් භාර ධාරාව අඩු කළ විට පසු නැඹුරු සෙනර් ධාරාව ලැබේ.',
      'I𝓏 = (Vₛ − V𝓏)/Rₛ − V𝓏/Rʟ',
    ],
    [
      'Follow the transformer secondary through the bridge. Two forward junctions reduce each peak. Use the transistor arrow and junction biases to identify the conducting circuit.',
      'සේතුවේ සන්ධි දෙකක විභව බැස්ම ශිඛරයෙන් අඩු කරන්න. ඊතලයෙන් ට්‍රාන්සිස්ටර වර්ගය හඳුනාගන්න.',
      '12√2 − 2(0.7) ≈ 15.6 V',
    ],
    [
      'For each amplifier diagram check whether there is negative feedback. Compare the calculated linear output with both supply rails before selecting an answer.',
      'ඍණ ප්‍රතිපෝෂණය තිබේදැයි බලන්න. ගණනය කළ ප්‍රතිදානය සැපයුම් සීමා සමඟ සසඳන්න.',
    ],
    [
      'Align the binary input pulses vertically and divide time wherever either changes. Use the truth table to identify the gate that produces the specified output.',
      'ආදානයක් වෙනස් වන සෑම විටම කාලය බෙදා සත්‍යතා වගුවෙන් ද්වාරය හඳුනාගන්න.',
    ],
    [
      'Replace an inverter with a NAND having joined inputs. Inverting both inputs of another NAND implements OR.',
      'NAND ආදාන එක් කර NOT ද ආදාන දෙකම වෙන වෙනම පෙරළා OR ද ලබාගන්න.',
      'N(A,A) = ¬A • N(¬A,¬B) = A + B',
    ],
    [
      'In the bridge exercise mark the path of conventional current through the load. In the following transistor circuit calculate the quiescent collector potential before adding the signal.',
      'සේතුවේ භාර ධාරා මාර්ගය ලකුණු කරන්න. සංඥාව යෙදීමට පෙර නිශ්චල සංග්‍රාහක විභවය සොයන්න.',
    ],
    [
      'Trace the output of the first transistor to the base of the second. In the light sensor circuit a changing resistance alters the base drive and hence the load current.',
      'පළමු ප්‍රතිදානය දෙවන පාදමට යයි. ආලෝක සංවේදකයේ ප්‍රතිරෝධ වෙනස භාර ධාරාව පාලනය කරයි.',
    ],
    [
      'In a divider biased amplifier find the emitter voltage and current first. Use the collector load drop to obtain the voltage remaining across the transistor.',
      'විමෝචක විභවය හා ධාරාව සොයා භාරයේ විභව බැස්මෙන් ට්‍රාන්සිස්ටරය හරහා විභවය ගණනය කරන්න.',
      'Iᴇ = (Vʙ − 0.7)/Rᴇ • Vᴄᴇ = Vᴄᴄ − IᴄRᴄ − Vᴇ',
    ],
    [
      'Estimate the required base current for the switching load. The optical control diagrams show how interrupting a light beam changes the receiver signal.',
      'ස්විචයට අවශ්‍ය පාදම ධාරාව සොයන්න. ආලෝක කදම්බය අවහිර කළ විට ග්‍රාහක සංඥාව වෙනස් වේ.',
      '1 mA/100 = 10 μA',
    ],
    [
      'The light dependent resistor and the fixed resistor span opposite supplies. Equal resistances put the comparator input at zero and mark the light threshold.',
      'ප්‍රතිවිරුද්ධ සමාන සැපයුම් අතර ආලෝක සංවේදී හා ස්ථිර ප්‍රතිරෝධ සමාන විට මධ්‍ය විභවය ශූන්‍යය.',
      'V₋ = −15 + 30R/(20000 + R) • R = 20 kΩ',
    ],
    [
      'For each diode orientation draw the load voltage during both halves of the sinusoidal input. Locate the zero crossings before marking blocked intervals.',
      'ඩයෝඩයේ දිශාව අනුව සයිනාකාර ආදානයේ ශූන්‍ය හරස් වීම් හා අවහිර වන අන්තර ලකුණු කරන්න.',
    ],
    [
      'A comparator changes state whenever the sinusoidal input crosses its reference. Mark the crossing times and join constant output levels to construct the pulse train.',
      'ආදානය යොමු අගය පසු කරන වේලාවලදී ප්‍රතිදාන මට්ටම් මාරු කර ස්පන්ද පෙළ අඳින්න.',
    ],
    [
      'Complete the table of input and output potentials. Convert the switching requirements into binary conditions and combine the terms that activate the alarm.',
      'ආදාන හා ප්‍රතිදාන වගුවෙන් අනතුරු ඇඟවීම ක්‍රියාත්මක කරන ද්විමය කොන්දේසි එක් කරන්න.',
    ],
    [
      'Compare the reference circuits for summing, following, inversion and integration. A voltage follower feeds the output directly to the negative input.',
      'එකතු කිරීම, අනුගමනය, ප්‍රතිලෝමනය හා අනුකලනය සසඳන්න. විභව අනුගාමකයේ ප්‍රතිදානය ඍණ ආදානයට සෘජුව යෙදේ.',
      'Aᵥ = 1 • Vₒ = −Rꜰ(V₁/R₁ + V₂/R₂)',
    ],
  ],
  'magnetic-gravitational-fields': [
    [
      'Compare the closed field lines around Earth, a current in a straight wire and a coil. Circular lines surround the wire while the coil has two poles.',
      'පෘථිවියේ හා දඟරයේ ධ්‍රැව දෙකක් ඇත. සෘජු කම්බිය වටා ක්ෂේත්‍ර රේඛා වෘත්තාකාරය.',
    ],
    [
      'A compass aligns with the local field. Its north tip indicates the tangent direction at each point around a magnet or current.',
      'මාලිමාවේ උතුරු තුඩ දේශීය චුම්බක ක්ෂේත්‍ර රේඛාවට ස්පර්ශක දිශාව පෙන්වයි.',
    ],
    [
      'Locate the poles of bar, cylindrical, horseshoe and ring magnets. Cutting a magnet produces smaller magnets with two poles each.',
      'දණ්ඩ, සිලින්ඩර, අශ්ව ලාඩම් හා වළලු චුම්බකවල ධ්‍රැව සොයන්න. කැපූ කොටස්වලටත් ධ්‍රැව දෙක බැගින් ඇත.',
    ],
    [
      'A suspended magnet settles along the magnetic meridian. Use a known pole to test another magnet by repulsion.',
      'නිදහසේ එල්ලූ චුම්බකය චුම්බක මධ්‍යාහ්න තලයේ පිහිටයි. දන්නා ධ්‍රැවයකින් විකර්ෂණය පරීක්ෂා කරන්න.',
    ],
    [
      'Stroke the bar in one direction or draw opposite poles from the centre to the ends. A current through a winding can also magnetise the core.',
      'එක් දිශාවකට පිරිමැදීමෙන් හෝ මැද සිට දෙකෙළවරට විරුද්ධ ධ්‍රැව ගෙන යාමෙන් චුම්බකනය කළ හැකිය.',
    ],
    [
      'Plot successive compass directions between two magnets. Lines join unlike poles and bend away from the central region between like poles.',
      'මාලිමාවෙන් දිශා ලකුණු කරන්න. විෂම ධ්‍රැව අතර රේඛා යා වේ. සමාන ධ්‍රැව අතර ඉවතට වක්‍ර වේ.',
    ],
    [
      'Superpose the bar magnet field on the uniform horizontal Earth field. A neutral point occurs where equal fields oppose each other.',
      'දණ්ඩේ ක්ෂේත්‍රය හා පෘථිවි තිරස් ක්ෂේත්‍රය සමාන හා ප්‍රතිවිරුද්ධ තැන උදාසීන ලක්ෂ්‍යයකි.',
      'Bₘ + Bₑ = 0',
    ],
    [
      'Declination is measured horizontally between geographic and magnetic north. Dip is the angle of the total field below the horizontal.',
      'භූගෝලීය හා චුම්බක උතුර අතර තිරස් කෝණය අපගමනයයි. ක්ෂේත්‍රය තිරස සමඟ සාදන කෝණය ආනතියයි.',
      'Bₕ = B cos δ • Bᵥ = B sin δ • tan δ = Bᵥ/Bₕ',
    ],
    [
      'In Oersted’s experiment align the wire above the compass along the magnetic meridian. Closing the circuit deflects the needle.',
      'ඔර්ස්ටඩ් පරීක්ෂණයේ මාලිමාව ඉහළින් උතුරු දකුණු දිශාවට කම්බිය තබා ධාරාව යවා උත්ක්‍රමණය බලන්න.',
    ],
    [
      'A vertical current produces concentric circles on a horizontal card. Reverse the current or move the compass across the wire to reverse the deflection.',
      'සිරස් කම්බිය වටා තිරස් තලයේ ඒකකේන්ද්‍රීය වෘත්ත ඇති වේ. ධාරාව හැරවූ විට දිශාව හැරේ.',
    ],
    [
      'A loop passes through the card in opposite directions. The fields reinforce between the two crossings and spread apart outside.',
      'පුඩුව කාඩ්පත හරහා විරුද්ධ දිශාවලට යයි. ඡේදන ලක්ෂ්‍ය දෙක අතර ක්ෂේත්‍ර එකතු වේ.',
    ],
    [
      'An anticlockwise current marks the north face of a coil. A long solenoid has an approximately uniform field inside and a weaker field near either end.',
      'වාමාවර්ත ධාරාව පෙනෙන මුහුණ උතුරයි. දිගු සොලිනොයිඩයක ඇතුළත ක්ෂේත්‍රය ආසන්නව ඒකාකාරය.',
      'B ≈ μ₀nI',
    ],
    [
      'Magnetic flux measures the field through an area. Measure the angle from the surface normal when projecting that area.',
      'චුම්බක ස්‍රාවය සෙවීමට ක්ෂේත්‍රය හා පෘෂ්ඨ අභිලම්බය අතර කෝණය ගන්න.',
      'Φ = BA cos θ • B = Φ/A • 1 T = 1 Wb m⁻²',
    ],
    [
      'Divide a curved current path into short directed elements. Draw the displacement from each element to the observation point to define its angle.',
      'වක්‍ර ධාරා මාර්ගය කුඩා දෛශික කොටස්වලට බෙදා නිරීක්ෂණ ලක්ෂ්‍යයට දෛශික අඳින්න.',
    ],
    [
      'The field contribution increases with current and transverse element length and decreases as the inverse square of distance.',
      'බයෝ සවාට් නියමයට අනුව ක්ෂේත්‍රය ධාරාවට හා ලම්බ දිගට සමානුපාතිකය. දුරේ වර්ගයට ප්‍රතිලෝමව සමානුපාතිකය.',
      'dB = μ₀I dℓ sin θ/(4πr²)',
    ],
    [
      'Radial elements contribute zero at the centre. For a circular path every tangent is perpendicular to the radius.',
      'අරීය කොටස්වලින් කේන්ද්‍රයට දායකත්වයක් නැත. වෘත්තයේ ස්පර්ශක අරයට ලම්බය.',
      'dB = μ₀I dℓ/(4πr²) • ∮dℓ = 2πr',
    ],
    [
      'Adding all elements gives the field at the centre of a circular coil. An arc contributes its fraction of the complete circle.',
      'වෘත්ත දඟරයේ සියලු දායකත්ව එක් කරන්න. චාපයට අදාළ භාගය කේන්ද්‍ර කෝණයෙන් ලැබේ.',
      'B = μ₀NI/(2r) • Bₐ = μ₀Iθ/(4πr)',
    ],
    [
      'The straight leads lie on a diameter and contribute no central field. Only the semicircle contributes.',
      'විෂ්කම්භය දිගේ ඇති සෘජු කොටස්වලින් කේන්ද්‍රයට ක්ෂේත්‍රයක් නැත. අර්ධ වෘත්තය පමණක් සලකන්න.',
      'θ = π • B = μ₀I/(4r)',
    ],
    [
      'For two concentric semicircular sections calculate each field with its own radius. Use the direction of circulation to determine the sign.',
      'ඒකකේන්ද්‍රීය අර්ධ වෘත්ත දෙකේ අරයන් වෙන වෙනම යොදා ධාරා දිශා අනුව ක්ෂේත්‍ර එකතු කරන්න.',
      'B = (μ₀I/4)(1/r₁ ± 1/r₂)',
    ],
    [
      'Equal semicircles in parallel carry equal currents around the centre in opposite senses. Their central fields cancel.',
      'සමාන සමාන්තර අර්ධ වෘත්තවල සමාන ධාරා ප්‍රතිවිරුද්ධව යන නිසා කේන්ද්‍රයේ ක්ෂේත්‍ර අවලංගු වේ.',
      'I₁ = I₂ = I/2 • B₁ = −B₂ = μ₀I/(8r)',
    ],
    [
      'Off the centre of a coil the transverse contributions of opposite elements cancel. Their axial components add.',
      'දඟර අක්ෂයේ ප්‍රතිවිරුද්ධ කොටස්වල තීර්යක් සංරචක කැපී ගොස් අක්ෂීය සංරචක එකතු වේ.',
      'Bₓ = B₀ sin³θ • sin θ = r/√(r² + x²)',
    ],
    [
      'Moving one radius along the axis reduces the central field by a factor of two times the square root of two.',
      'අක්ෂය දිගේ අරයක් දුර ගිය විට කේන්ද්‍ර ක්ෂේත්‍රය 2√2 න් බෙදූ අගය ලැබේ.',
      'B₀ = 6.28 × 10⁻⁴ T • B(r) = B₀/(2√2) ≈ 2.22 × 10⁻⁴ T',
    ],
    [
      'Measure both end angles from the perpendicular to a finite straight wire. A semi-infinite wire gives half the field of an infinite wire.',
      'සීමිත සෘජු කම්බියේ අන්ත දෙකට කෝණ මනින්නේ කම්බියට ඇඳි ලම්බයේ සිටය.',
      'B = μ₀I(sin α + sin β)/(4πd) • B∞ = μ₀I/(2πd)',
    ],
    [
      'At the centre of the hairpin bend the fields of the two straight arms reinforce the semicircle field.',
      'කොණ්ඩා කටු හැඩයේ නැම්මේ කේන්ද්‍රයේ සෘජු බාහු හා අර්ධ වෘත්තයේ ක්ෂේත්‍ර එකතු වේ.',
      'B = 2μ₀I/(4πr) + μ₀I/(4r)',
    ],
    [
      'Draw the tangent to each circular field at the observation point. Subtract opposing fields or resolve perpendicular fields before combining.',
      'නිරීක්ෂණ ලක්ෂ්‍යයේ වෘත්තවලට ස්පර්ශක අඳින්න. විරුද්ධ ක්ෂේත්‍ර අඩු කර ලම්බ ක්ෂේත්‍ර දෛශිකව එක් කරන්න.',
      'B² = B₁² + B₂² • I₁/r₁ = I₂/r₂',
    ],
    [
      'The circular field of a wire distorts a uniform field. Find the cancellation side before calculating the distance to the neutral point.',
      'කම්බියේ වෘත්ත ක්ෂේත්‍රය ඒකාකාර ක්ෂේත්‍රයට විරුද්ධ වන පැත්තේ උදාසීන ලක්ෂ්‍යය සොයන්න.',
      'r = μ₀I/(2πB₀)',
    ],
    [
      'A current carrying rod between magnet poles moves when the circuit closes. Reversing either the current or the field reverses the motion.',
      'ධ්‍රැව අතර ධාරාව ගෙනයන දණ්ඩ චලනය වේ. ධාරාව හෝ ක්ෂේත්‍රය හැරවූ විට බලය හැරේ.',
    ],
    [
      'Use the left hand rule to relate force, field and conventional current. Reversing both field and current leaves the force unchanged.',
      'ෆ්ලෙමින්ගේ වමත් නියමයෙන් බල දිශාව ගන්න. ධාරාව හා ක්ෂේත්‍රය දෙකම හැරවූ විට බලය නොවෙනස්ය.',
    ],
    [
      'For an inclined wire resolve its length perpendicular to the field. The force is normal to the plane containing the wire and field.',
      'ආනත කම්බියේ ක්ෂේත්‍රයට ලම්බ දිග ගන්න. බලය කම්බිය හා ක්ෂේත්‍රය පිහිටි තලයට ලම්බය.',
      'F ∝ BIℓ sin θ',
    ],
    [
      'One tesla produces one newton on one metre carrying one ampere perpendicular to the field. Parallel and antiparallel wires experience zero force.',
      'ටෙස්ලා එකක ක්ෂේත්‍රයට ලම්බ මීටරයක කම්බියේ ඇම්පියරයක් යන විට බලය නිව්ටන් එකකි.',
      'F = BIℓ sin θ • 1 T = 1 N A⁻¹ m⁻¹',
    ],
    [
      'Resolve the field along and across an inclined conductor. Only the transverse component contributes to the magnetic force.',
      'සන්නායකයට ලම්බ චුම්බක ක්ෂේත්‍ර සංරචකය පමණක් බලයට දායක වේ.',
      'B⊥ = B sin θ • F = B⊥Iℓ',
    ],
    [
      'Find the field of each long wire at the other. Like currents attract and the field between them weakens.',
      'සමාන්තර කම්බිවල එකම දිශාවේ ධාරා ආකර්ෂණය වේ. ඒ අතර ක්ෂේත්‍ර ප්‍රතිවිරුද්ධය.',
      'B₁ = μ₀I₁/(2πd) • F₂ = B₁I₂ℓ',
    ],
    [
      'Increasing either current increases the attraction. Doubling the wire separation halves the force per unit length.',
      'ආකර්ෂණය ධාරා ගුණිතයට සමානුපාතිකය. පරතරය දෙගුණ කළ විට ඒකක දිගක බලය අඩක් වේ.',
      'F/ℓ = μ₀I₁I₂/(2πd)',
    ],
    [
      'Opposite currents strengthen the field in the gap. Each conductor is pushed away from the other with equal force.',
      'විරුද්ධ ධාරා අතර ක්ෂේත්‍ර ශක්තිමත් වේ. කම්බි දෙක සමාන බලවලින් විකර්ෂණය වේ.',
    ],
    [
      'For a rectangular loop the opposite sides carry opposite currents. Equal forces on separate lines of action form a couple.',
      'සෘජුකෝණාස්‍ර පුඩුවේ විරුද්ධ පැතිවල සමාන හා ප්‍රතිවිරුද්ධ බල යුග්මයක් සාදයි.',
    ],
    [
      'Find the perpendicular distance between the forces as the loop turns. Multiply one force by this distance to obtain the torque.',
      'පුඩුව හැරෙන විට බල රේඛා අතර ලම්බ දුර එක් බලයකින් ගුණ කර ව්‍යාවර්තය සොයන්න.',
      'F = BIa • d = b sin θ',
    ],
    [
      'Multiply the single turn torque by the number of turns. The torque vanishes when the area normal aligns with the field.',
      'එක් වටයක ව්‍යාවර්තය වට ගණනින් ගුණ කරන්න. අභිලම්බය ක්ෂේත්‍රයට සමාන්තර විට ව්‍යාවර්තය ශූන්‍යය.',
      'τ = NBIA sin θ • τₘₐₓ = NBIA',
    ],
    [
      'Compare the forces on the four sides of a rotating coil. A split ring reverses the current each half turn to maintain the direction of rotation.',
      'මෝටරයේ බෙදුණු වළල්ල අර්ධ වටයකට වරක් ධාරාව හරවා ව්‍යාවර්ත දිශාව පවත්වා ගනී.',
    ],
    [
      'Replace the current in a short wire by moving charges. The magnetic force on a single charge depends on its transverse speed.',
      'කම්බියේ ධාරාව චලනය වන ආරෝපණ ලෙස සලකා තනි ආරෝපණයේ චුම්බක බලය ලබාගන්න.',
      'I = nqAv • F = abs(q)vB sin θ',
    ],
    [
      'For opposite signs of charge moving at the same velocity the deflections are opposite. A stationary charge feels no magnetic force.',
      'එකම ප්‍රවේගය ඇති විරුද්ධ ආරෝපණ ප්‍රතිවිරුද්ධව නැමේ. නිශ්චල ආරෝපණයට චුම්බක බලයක් නැත.',
    ],
    [
      'Resolve the incident velocity parallel and perpendicular to the field. The parallel motion continues unchanged.',
      'ක්ෂේත්‍රයට සමාන්තර ප්‍රවේගය නියතය. ලම්බ සංරචකයෙන් වෘත්ත චලිතය ලැබේ.',
      'v∥ = v cos θ • v⊥ = v sin θ',
    ],
    [
      'The magnetic force is perpendicular to motion. It changes momentum direction while leaving kinetic energy constant.',
      'චුම්බක බලය ප්‍රවේගයට ලම්බ බැවින් චාලක ශක්තිය නොවෙනස්ව ගම්‍යතා දිශාව වෙනස් වේ.',
      'F·v = 0 • ΔK = 0',
    ],
    [
      'For perpendicular entry the magnetic force supplies the centripetal force. The radius is proportional to momentum.',
      'ලම්බව ඇතුළු වන අංශුවේ කේන්ද්‍රාභිසාරී බලය චුම්බක බලයයි. අරය ගම්‍යතාවට සමානුපාතිකය.',
      'mv²/r = abs(q)vB • r = mv/(abs(q)B)',
    ],
    [
      'Sketch the centre of curvature on the force side of the entry point. A particle leaving a bounded field continues along the tangent.',
      'වක්‍රතා කේන්ද්‍රය බලය දෙසින් ලකුණු කරන්න. ක්ෂේත්‍රයෙන් පිටවූ අංශුව ස්පර්ශකය දිගේ යයි.',
    ],
    [
      'Crossed electric and magnetic fields can produce zero net deflection. Only particles with the selected speed pass straight through.',
      'හරස් විද්‍යුත් හා චුම්බක ක්ෂේත්‍රවල බල සමාන වන වේගය ඇති අංශු නොනැමී යයි.',
      'qE = qvB • v = E/B',
    ],
    [
      'Circular motion combined with steady axial motion gives a helix. The pitch is the axial distance travelled in one revolution.',
      'වෘත්ත චලිතය හා ඒකාකාර අක්ෂීය චලිතය එක් වී සර්පිලයක් ලැබේ. එක් වටයක අක්ෂීය දුර පොට පරතරයයි.',
      'T = 2πm/(abs(q)B) • p = v∥T',
    ],
    [
      'In a current carrying slab the field deflects mobile charges towards one edge. Opposite surface charges establish the transverse Hall field.',
      'හෝල් ආචරණයේදී චුම්බක බලයෙන් වාහක පුවරුවේ එක් දාරයකට හැරී දාර අතර විභව වෙනසක් ඇති වේ.',
    ],
    [
      'The Hall voltage stops rising when electric and magnetic forces balance. Express drift speed in terms of carrier density and slab dimensions.',
      'විද්‍යුත් හා චුම්බක බල තුලනය වූ විට හෝල් විභවය ස්ථිර වේ. ධාරාවෙන් ප්ලාවිත වේගය සොයන්න.',
      'E = vᴅB • Vₕ = Bvᴅw • abs(Vₕ) = BI/(net)',
    ],
    [
      'A changing magnetic field through a coil can induce a voltage without direct electrical contact. A closed path permits induced current.',
      'දඟරය හරහා චුම්බක ක්ෂේත්‍රය වෙනස් කිරීමෙන් සෘජු ස්පර්ශයකින් තොරව විභවයක් ප්‍රේරණය වේ.',
    ],
    [
      'Change the field strength, loop area or orientation to change flux linkage. A steady flux gives no induced voltage.',
      'ක්ෂේත්‍රය, වර්ගඵලය හෝ දිශානතිය වෙනස් කර ස්‍රාව බැඳීම වෙනස් කරන්න. නියත ස්‍රාවයට ප්‍රේරණයක් නැත.',
      'NΦ = NBA cos θ',
    ],
    [
      'Move a bar magnet towards and away from a galvanometer coil. The deflection reverses with the motion and disappears when the magnet stops.',
      'ගැල්වනෝමීටර දඟරයට චුම්බකය ළං කරන හා ඈත් කරන විට උත්ක්‍රමණ දිශාව හැරේ.',
    ],
    [
      'Faster motion and additional turns increase the induced voltage. Faraday’s law relates its magnitude to the rate of change of linkage.',
      'චුම්බකය වේගයෙන් ගෙන යාම හා වට ගණන වැඩි කිරීමෙන් ෆැරඩේ නියමය අනුව ප්‍රේරිත විද්‍යුත්ගාමක බලය වැඩි වේ.',
      'abs(ε) = N abs(ΔΦ)/Δt',
    ],
    [
      'Calculate the flux change per turn before multiplying by the turn count. A change of one weber turn per second induces one volt.',
      'එක් වටයක ස්‍රාව වෙනස වට ගණනින් ගුණ කර කාලයෙන් බෙදන්න. තත්පරයට වෙබර් එකක් වෝල්ට් එකකි.',
      '1 Wb s⁻¹ = 1 V',
    ],
    [
      'Lenz’s law gives the negative sign. The induced current produces a field opposing the change in flux that caused it.',
      'ලෙන්ස් නියමයේ ඍණ ලකුණෙන් පෙන්වන්නේ ප්‍රේරිත ධාරාව නිසා ස්‍රාව වෙනසට ඇති විරෝධයයි.',
      'ε = −d(NΦ)/dt',
    ],
    [
      'An approaching north pole induces a north face on the coil. A receding pole produces attraction. In both cases an external force must do work.',
      'උතුරු ධ්‍රැවයක් ළං කරන විට දඟරයේ ළඟ මුහුණ උතුරු වේ. ඈත් කරන විට ආකර්ෂණය වේ.',
    ],
    [
      'A conductor moving across a field separates charges along its length. Motion along the field produces no separation.',
      'ක්ෂේත්‍රය හරහා චලනය වන දණ්ඩේ ආරෝපණ වෙන් වේ. සමාන්තර චලනයට ප්‍රේරණයක් නැත.',
    ],
    [
      'A sliding rod sweeps out additional area between two rails. The flux change in a short time gives the motional voltage.',
      'පීලි දෙක අතර ලිස්සන දණ්ඩ අතුගාන වර්ගඵලයෙන් ස්‍රාව වෙනස්වීම සොයන්න.',
      'ΔA = ℓvΔt • ε = Bℓv',
    ],
    [
      'When the rails form a closed circuit the rod carries current. Its magnetic force opposes the imposed motion.',
      'වැසුණු පීලි පරිපථයේ ප්‍රේරිත ධාරාව නිසා දණ්ඩේ චලනයට විරුද්ධ බලයක් ඇති වේ.',
      'I = Bℓv/R • F = B²ℓ²v/R',
    ],
    [
      'Use the generator right hand rule to find the positive end. At equilibrium the electric force on a charge balances magnetic deflection.',
      'ෆ්ලෙමින්ගේ දකුණත් නියමයෙන් ධන අග්‍රය සොයන්න. සමතුලිතයේ විද්‍යුත් හා චුම්බක බල සමානය.',
      'qV/ℓ = qvB',
    ],
    [
      'The mechanical power needed for uniform motion equals the heating power in the circuit. For oblique motion use the velocity across the field.',
      'ඒකාකාර චලනයට අවශ්‍ය යාන්ත්‍රික ජවය පරිපථයේ තාප ජවයට සමානය.',
      'Fv = B²ℓ²v²/R = I²R',
    ],
    [
      'Compare motion perpendicular, parallel and antiparallel to the field. The rod must cut field lines to produce a voltage between its ends.',
      'සමාන්තර හා ප්‍රතිසමාන්තර චලිතයේදී ක්ෂේත්‍ර රේඛා නොකැපේ. ලම්බ චලිතයේ ප්‍රේරණය උපරිමය.',
      'ε = Bℓv sin θ',
    ],
    [
      'Resolve an oblique velocity before finding the induced voltage. In a rotating rod the speed increases linearly from the pivot.',
      'ආනත ප්‍රවේගය විභේදනය කරන්න. භ්‍රමණ දණ්ඩේ වේගය අක්ෂයෙන් දුර සමඟ වැඩි වේ.',
      'v = ωr • dε = Bωr dr',
    ],
    [
      'A conducting disc and a rotating radius have the same centre to rim voltage. Connect one contact to the axle and one to the circumference.',
      'භ්‍රමණ තැටියේ කේන්ද්‍රය හා දාරය අතර විභවය භ්‍රමණ අරයක අග්‍ර අතර විභවයට සමානය.',
      'ε = ½BωL²',
    ],
    [
      'Calculate the current and dissipated power in the moving rail circuit. Integrating the current gives the total charge passing a section.',
      'චල පීලි පරිපථයේ ධාරාව හා ජව හානිය සොයන්න. ධාරාව කාලය අනුව අනුකලනයෙන් ආරෝපණය ලැබේ.',
      'P = ε²/R • Q = −NΔΦ/R',
    ],
    [
      'For a coil whose field reverses use the sum of the initial and final field magnitudes. Divide the total linkage change by the reversal time.',
      'ක්ෂේත්‍රය හැරෙන විට මුල් හා අවසාන විශාලත්ව එකතු කර ස්‍රාව වෙනස ගණනය කරන්න.',
      'ΔB = −2B • abs(ε) = 2NBA/Δt',
    ],
    [
      'A rectangular frame entering a uniform field develops a constant voltage. The voltage vanishes when fully inside and reverses on leaving.',
      'ඒකාකාර ක්ෂේත්‍රයට රාමුව ඇතුළු වෙද්දී නියත විභවයක් ලැබේ. සම්පූර්ණයෙන් ඇතුළතදී එය ශූන්‍යය.',
      'Δt = w/v • ε = ±Bℓv',
    ],
    [
      'Shade the two voltage pulses on the time graph. Their equal and opposite areas show that the net charge transferred during the complete crossing is zero.',
      'ඇතුළු වන හා පිටවන විභව ස්පන්ද දෙකේ ලකුණු සහිත වර්ගඵල එකතුව ශූන්‍යය.',
      '∫ε dt = 0',
    ],
    [
      'Read the induced voltage from the slope of the flux graph. A straight descending segment gives a constant positive voltage with the chosen polarity.',
      'ස්‍රාව කාල ප්‍රස්තාරයේ ඍණ අනුක්‍රමණය ප්‍රේරිත විභවයයි. පහළ බසින සරල රේඛාවට නියත ධන අගයකි.',
    ],
    [
      'For a bent moving conductor add the voltages of its segments with signs. In a uniform field the result depends on the projected endpoint separation.',
      'නැමුණු සන්නායකයේ කොටස්වල ප්‍රේරිත විභව ලකුණු සමඟ එකතු කරන්න.',
      'Vₓ − Vᵧ = Bv(ℓ₁ − ℓ₂)',
    ],
    [
      'A falling bar accelerates until magnetic braking balances its weight. With an open circuit the magnetic braking current vanishes.',
      'වැටෙන දණ්ඩේ චුම්බක තිරිංග බලය බරට සමාන විට සීමාකාරී වේගය ලැබේ.',
      'mg = B²ℓ²vₜ/R • vₜ = mgR/(B²ℓ²)',
    ],
    [
      'A slotted conductor interrupts circulating eddy currents. Compare the damping of a solid metal plate and a plate divided into narrow strips.',
      'කැපුම් ඇති තහඩුවක සුළි ධාරා මාර්ග බිඳී ඝන තහඩුවකට වඩා අවමන්දනය අඩු වේ.',
    ],
    [
      'Induced currents heat a conductor and oppose its motion. In a moving coil meter the conducting former helps the pointer settle quickly.',
      'සුළි ධාරා නිසා තාපය හා චලනයට විරුද්ධ බල ඇති වේ. චල දඟර මීටරයේ මෙය අවමන්දනයට යොදයි.',
    ],
    [
      'Curved pole pieces and a cylindrical iron core create a radial field. The suspended coil experiences maximum turning effect throughout the pointer scale.',
      'වක්‍ර ධ්‍රැව හා සිලින්ඩරාකාර යකඩ හරය අරීය ක්ෂේත්‍රයක් සාදයි.',
      'τ = NBIA',
    ],
    [
      'At equilibrium the spring torque equals the magnetic torque. A larger coil area or weaker spring increases current sensitivity.',
      'සමතුලිතයේ දුන්නේ හා දඟරයේ ව්‍යාවර්ත සමානය. දඟර වර්ගඵලය වැඩි කළ විට සංවේදීතාව වැඩි වේ.',
      'κθ = NBIA • θ/I = NBA/κ',
    ],
    [
      'Alternating current changes direction periodically. Compare it with a steady direct current by the heating produced in the same resistance.',
      'ප්‍රත්‍යාවර්ත ධාරාව ආවර්තිතව දිශාව මාරු කරයි. සරල ධාරාව සමඟ තාප ඵලය සසඳන්න.',
    ],
    [
      'The signed average of a sinusoid over one cycle is zero. Its mean square is half the square of its peak value.',
      'සයිනාකාර ධාරාවක චක්‍රයක මධ්‍යන්‍යය ශූන්‍යය. මධ්‍යන්‍ය වර්ගය ශිඛරයේ වර්ගයෙන් අඩකි.',
      'I = I₀ sin ωt • Iᵣₘₛ = I₀/√2',
    ],
    [
      'The effective alternating voltage equals the direct voltage producing the same mean heating power in a resistor.',
      'සමාන මධ්‍යන්‍ය තාප ජවයක් දෙන සරල විභවය ප්‍රත්‍යාවර්ත විභවයේ සඵල අගයයි.',
      'Vᵣₘₛ = V₀/√2 • P = Vᵣₘₛ²/R',
    ],
    [
      'A rotating coil generator uses two slip rings and fixed brushes. Each half revolution reverses the induced voltage at the terminals.',
      'භ්‍රමණ දඟර ජනකයේ ලිස්සන වළලු දෙකක් හා ස්ථිර බුරුසු ඇත. අර්ධ වටයකට වරක් විභවය හැරේ.',
    ],
    [
      'Mark successive angular positions of a rotating side. Its speed across the field is greatest when its velocity is normal to the field.',
      'දඟර පැත්තේ ප්‍රවේගය ක්ෂේත්‍රයට ලම්බ වන විට රේඛා කැපීම උපරිමය.',
      'θ = ωt',
    ],
    [
      'The two active sides contribute equal voltages in series. Substitute the tangential speed and coil dimensions to obtain the peak output.',
      'සක්‍රිය පැති දෙකේ සමාන විභව ශ්‍රේණිගතව එකතු වේ. ස්පර්ශීය වේගය ආදේශ කරන්න.',
      'ε = 2NBℓv sin ωt • ε₀ = NBAω',
    ],
    [
      'Compare the flux and voltage graphs. Maximum flux occurs at zero voltage and the peaks are a quarter cycle apart.',
      'ස්‍රාවය උපරිම විට විභවය ශූන්‍යය. වක්‍රවල ශිඛර අතර කාලය ආවර්තයෙන් හතරෙන් එකකි.',
      'NΦ = NBA cos ωt • ε = NBAω sin ωt',
    ],
    [
      'An alternating primary current sets up changing flux in a common iron core. The same changing flux links each turn of the secondary winding.',
      'ප්‍රාථමික ප්‍රත්‍යාවර්ත ධාරාවෙන් පොදු හරයේ විචල්‍ය ස්‍රාවයක් ඇති වී ද්විතීයිකයේ විභවයක් ප්‍රේරණය වේ.',
    ],
    [
      'For an ideal transformer the voltage ratio equals the turns ratio. Conservation of power gives the inverse current ratio.',
      'පරිපූර්ණ පරිණාමකයේ විභව අනුපාතය වට අනුපාතයට සමානය. ධාරා අනුපාතය එහි පරස්පරයයි.',
      'Vₛ/Vₚ = Nₛ/Nₚ = Iₚ/Iₛ',
    ],
    [
      'Winding resistance, flux leakage, eddy currents and repeated magnetisation reduce efficiency. Compare useful secondary power with input power.',
      'කම්බි ප්‍රතිරෝධය, ස්‍රාව කාන්දුව, සුළි ධාරා හා චුම්බක පශ්චාත්ගාමීත්වය කාර්යක්ෂමතාව අඩු කරයි.',
      'η = Pₛ/Pₚ × 100%',
    ],
    [
      'Insulated laminations restrict eddy currents in the iron core. Wind the coils close together to reduce the fraction of flux missing the secondary.',
      'පරිවරණය කළ යකඩ පත්‍ර සුළි ධාරා අඩු කරයි. සමීපව එතූ දඟර ස්‍රාව කාන්දුව අඩු කරයි.',
    ],
    [
      'For fixed transmitted power a higher line voltage requires less current. The resistive power loss therefore falls with the square of the voltage ratio.',
      'නියත සම්ප්‍රේෂණ ජවයට වෝල්ටීයතාව වැඩි කළ විට ධාරාව හා ප්‍රතිරෝධී ජව හානිය අඩු වේ.',
      'VₚIₚ = VₛIₛ • Pₗ = I²R',
    ],
    [
      'The split ring of a direct current generator exchanges brush contacts every half turn. Both halves of the sine wave appear with the same polarity.',
      'සරල ධාරා ජනකයේ බෙදුණු වළල්ල අර්ධ වටයකට වරක් බුරුසු සම්බන්ධතා මාරු කරයි.',
      'εₒ = εₘ abs(sin ωt)',
    ],
    [
      'Trace the coil sides before and after a half turn. The internal voltage reverses while the current through the external load keeps the same direction.',
      'අර්ධ වටයකින් දඟරයේ විභවය හැරුණත් බාහිර භාරයේ ධාරා දිශාව නොවෙනස්ය.',
    ],
    [
      'Several coils at different angles reach their peak voltages at different times. More commutator segments reduce the ripple at the brushes.',
      'විවිධ කෝණවල දඟරවල ශිඛර වෙනස් වේලාවල ලැබේ. කොටස් වැඩි විට ප්‍රතිදානය සුමටය.',
    ],
    [
      'In a motor the rotating winding generates a back voltage opposing the supply. At starting the speed and back voltage are zero.',
      'මෝටරය හැරෙන විට සැපයුමට විරුද්ධ ප්‍රති විද්‍යුත්ගාමක බලයක් ඇති වේ. ආරම්භයේ ධාරාව විශාලය.',
      'V = Eᵦ + IR • Pₘ = EᵦI',
    ],
    [
      'In the current balance the magnetic force on the horizontal conductor turns the beam. Add small masses to restore its original horizontal position.',
      'ධාරා තුලාවේ තිරස් කම්බියේ චුම්බක බලය කුඩා බර යොදා තුලනය කරන්න.',
    ],
    [
      'Take moments about the pivot. For equal arms a plot of balancing weight against current has gradient equal to field times active length.',
      'හැරවුම් ලක්ෂ්‍යය වටා ඝූර්ණ ගන්න. සමාන බාහු සඳහා තුලන බර හා ධාරාව අතර අනුක්‍රමණය සොයන්න.',
      'BIℓd₁ = mgd₂ • mg/I = Bℓ',
    ],
    [
      'Two masses attract along their line of centres. The forces are equal and opposite and proportional to the product of the masses.',
      'ස්කන්ධ දෙක කේන්ද්‍ර යා කරන රේඛාව දිගේ සමාන හා ප්‍රතිවිරුද්ධ බලවලින් ආකර්ෂණය වේ.',
      'F = Gm₁m₂/r²',
    ],
    [
      'Convert the separation of the two equal masses to metres before squaring. Doubling the distance reduces the attraction to one quarter.',
      'පරතරය මීටරවලට හරවා වර්ග කරන්න. දුර දෙගුණ කළ විට ආකර්ෂණය හතරෙන් එකකි.',
      'G = 6.67 × 10⁻¹¹ N m² kg⁻² • F = G × 100²/0.10² = 6.67 × 10⁻⁵ N',
    ],
    [
      'Compare the small gravitational attraction of blocks on a rough surface with the limiting static friction. Equality gives the threshold of sliding.',
      'රළු තලයේ කුට්ටි අතර ගුරුත්වාකර්ෂණය සීමාකාරී ස්ථිතික ඝර්ෂණය සමඟ සසඳන්න.',
      'Gm₁m₂/r² = μₛm₁g',
    ],
    [
      'Gravitational field strength is the force per unit test mass. The direction is that of the acceleration of a freely falling body.',
      'ගුරුත්වාකර්ෂණ ක්ෂේත්‍ර තීව්‍රතාව ඒකක ස්කන්ධයක බලයයි. දිශාව නිදහස් වැටීමේ ත්වරණ දිශාවයි.',
      'g = F/m • 1 N kg⁻¹ = 1 m s⁻²',
    ],
    [
      'Outside a spherical mass the field points radially inward. Cancelling the test mass leaves a strength depending only on the source and distance.',
      'ගෝලයෙන් පිටත ක්ෂේත්‍රය කේන්ද්‍රය දෙසටය. පරීක්ෂක ස්කන්ධය කැපී යයි.',
      'g = GM/r²',
    ],
    [
      'For a small change of position along the field divide the potential decrease by the displacement. The negative sign indicates motion towards lower potential.',
      'ක්ෂේත්‍රය දිගේ කුඩා විස්ථාපනයක විභව අඩුවීම විස්ථාපනයෙන් බෙදා තීව්‍රතාව සොයන්න.',
      'gᵣ = −dV/dr',
    ],
    [
      'For a uniform sphere only the enclosed mass contributes to the internal field. Its strength grows linearly with distance from the centre.',
      'ඒකාකාර ගෝලයක් තුළ අදාළ අරයට ඇතුළත ස්කන්ධය පමණක් දායක වේ. තීව්‍රතාව අරයට සමානුපාතිකය.',
      'Mᵣ = M(r/R)³ • gᵣ = GMr/R³',
    ],
    [
      'Gravitational potential is potential energy per unit mass. The external work for a slow transfer equals the increase in potential energy.',
      'ගුරුත්ව විභවය ඒකක ස්කන්ධයක විභව ශක්තියයි. සෙමින් ගෙන යාමේ බාහිර කාර්යය විභව ශක්ති වෙනසයි.',
      'V = U/m • W = m(Vᵦ − Vₐ)',
    ],
    [
      'Taking zero potential at infinity gives a negative potential near an attracting mass. Multiply by the second mass to find the energy of the pair.',
      'අනන්තයේ විභවය ශූන්‍ය ලෙස ගත් විට ස්කන්ධය අසල විභවය ඍණය.',
      'V = −GM/r • U = −GMm/r',
    ],
    [
      'Along a diameter the signed field changes direction at the centre. Its magnitude reaches a maximum at the surface and falls outside.',
      'විෂ්කම්භය දිගේ යන විට කේන්ද්‍රයේ ක්ෂේත්‍ර දිශාව හැරේ. මතුපිටදී විශාලත්වය උපරිමය.',
      'g₀ = GM/R² • gₕ/g₀ = R²/(R + h)²',
    ],
    [
      'The potential curve is continuous at both surfaces and is lowest at the centre. Its slope there vanishes by symmetry.',
      'විභව වක්‍රය පෘෂ්ඨ දෙකේදී අඛණ්ඩය. කේන්ද්‍රයේ විභවය අවම හා අනුක්‍රමණය ශූන්‍යය.',
      'V(R) = −GM/R • V(0) = −3GM/(2R)',
    ],
    [
      'For circular motion gravity supplies the radial force. The kinetic energy is half the magnitude of the gravitational potential energy.',
      'වෘත්ත කක්ෂයට ගුරුත්වයෙන් කේන්ද්‍රාභිසාරී බලය ලැබේ. චාලක ශක්තිය විභව ශක්තියේ විශාලත්වයෙන් අඩකි.',
      'mv²/r = GMm/r² • K = GMm/(2r) • E = −GMm/(2r)',
    ],
    [
      'Use constant surface gravity only for small heights. For a large change in altitude calculate the difference between the two potentials.',
      'කුඩා උසකට පමණක් මතුපිට ගුරුත්ව ත්වරණය නියතව ගන්න. විශාල උසකට විභව ශක්ති වෙනස ගණනය කරන්න.',
      'W = GMm(1/R − 1/r) ≈ mg(r − R)',
    ],
    [
      'For minimum escape the final speed at infinity is zero. Equate the launch kinetic energy to the magnitude of the initial binding energy.',
      'අවම වියෝග වේගයට අනන්තයේ අවසාන වේගය ශූන්‍යය. ආරම්භක චාලක ශක්තිය අවශ්‍ය විභව ශක්ති වැඩිවීමට සමාන කරන්න.',
      'vₑ = √(2GM/R) = √(2gR)',
    ],
    [
      'Substitute orbital circumference divided by period into the circular speed relation. The square of the period varies as the cube of orbital radius.',
      'කක්ෂ පරිධිය ආවර්ත කාලයෙන් බෙදා වේගය ආදේශ කරන්න. ආවර්ත කාලයේ වර්ගය අරයේ ඝනයට සමානුපාතිකය.',
      'vₒ = √(GM/r) • T² = 4π²r³/(GM)',
    ],
    [
      "A geostationary satellite travels eastward above the equator with Earth's rotation period. Subtract Earth’s radius from the calculated orbital radius.",
      'භූස්ථාවර චන්ද්‍රිකාව සමකයට ඉහළින් නැගෙනහිරට පෘථිවි භ්‍රමණ කාලයෙන් ගමන් කරයි.',
      'T ≈ 86164 s • h = (GMT²/4π²)⅓ − R ≈ 35800 km',
    ],
    [
      'Divide the orbital circumference by one day to estimate satellite speed. For a surface launch compare the initial energy with that needed at infinity.',
      'චන්ද්‍රිකා වේගය සෙවීමට කක්ෂ පරිධිය දිනක තත්පර ගණනින් බෙදන්න.',
      'v = 2πr/T ≈ 3.1 km s⁻¹ • vₑ = √2 vₒ',
    ],
    [
      'Build the triangular system one mass at a time. Count each pair once when adding the three negative interaction energies.',
      'ත්‍රිකෝණයේ ස්කන්ධ යුගල තුනම එක් වරක් බැගින් ගෙන ඍණ විභව ශක්ති එකතු කරන්න.',
      'U = −G(m₁m₂/r₁₂ + m₁m₃/r₁₃ + m₂m₃/r₂₃)',
    ],
  ],
  heat: [
    [
      'Cover of the heat notebook. The first lesson on temperature begins on page 2.',
      'තාපය පොතේ කවරයයි. උෂ්ණත්ව පාඩම දෙවන පිටුවෙන් ඇරඹේ.',
    ],
    [
      'Touch can give misleading comparisons of hot and cold. Temperature determines the direction of energy transfer when two bodies are brought into thermal contact.',
      'ස්පර්ශයෙන් උණුසුම සැසඳීම සෑම විටම නිවැරදි නොවේ. තාපය ගලන දිශාව උෂ්ණත්වයෙන් තීරණය වේ.',
    ],
    [
      'Two bodies separately in thermal equilibrium with a third are in equilibrium with each other. This is the zeroth law of thermodynamics.',
      'තුන්වන වස්තුවක් සමඟ වෙන වෙනම තාප සමතුලිත වස්තු දෙකක් එකිනෙක සමඟ ද සමතුලිතය. මෙය ශූන්‍ය නියමයයි.',
      'Tₐ = T꜀ • Tᵦ = T꜀ ⇒ Tₐ = Tᵦ',
    ],
    [
      'A thermometer uses a property that changes reproducibly with temperature. Examples are liquid volume, gas pressure, electrical resistance and the voltage of a thermocouple.',
      'ද්‍රව පරිමාව, වායු පීඩනය, ප්‍රතිරෝධය හා තාප යුග්ම විභවය උෂ්ණමිතික ගුණ වේ.',
    ],
    [
      'For calibration choose two reproducible states. The ice point uses pure melting ice. The steam point uses saturated steam above boiling water at standard atmospheric pressure.',
      'සම්මත වායුගෝලීය පීඩනයේ දියවන පිරිසිදු අයිස් හා උතුරන ජලයට ඉහළින් ඇති සන්තෘප්ත වාෂ්පයෙන් ස්ථිර ලක්ෂ්‍ය ලැබේ.',
      'p = 101325 Pa',
    ],
    [
      'Mark the two readings on the instrument. Divide the interval into one hundred equal parts on the Celsius scale or one hundred and eighty on the Fahrenheit scale.',
      'ස්ථිර ලක්ෂ්‍ය අතර පරාසය සෙල්සියස් සඳහා සමාන කොටස් 100කට ද ෆැරන්හයිට් සඳහා 180කට ද බෙදන්න.',
      '0 °C ↔ 32 °F • 100 °C ↔ 212 °F',
    ],
    [
      'The triple point of water is a state in which solid, liquid and vapour coexist in equilibrium. Distinguish the size of a temperature interval from the choice of zero.',
      'ජලයේ ත්‍රික ලක්ෂ්‍යයේ අයිස්, ජලය හා වාෂ්ප සමතුලිතව පවතී. පරිමාණයේ ශූන්‍යය හා ඒකකය වෙන්කර සලකන්න.',
      'T₃ ≈ 273.16 K • T/K = θ/°C + 273.15',
    ],
    [
      'Draw the straight calibration line through the two fixed points. The fraction of the property interval equals the fraction of the temperature interval.',
      'ස්ථිර ලක්ෂ්‍ය යා කළ සරල රේඛාවේ ගුණයේ වෙනස්වීමේ භාගය උෂ්ණත්ව වෙනස්වීමේ භාගයට සමානය.',
      '(θ − θ₁)/(θ₂ − θ₁) = (X − X₁)/(X₂ − X₁)',
    ],
    [
      'Eliminate the measured property between the Celsius and Fahrenheit expressions. For a liquid thermometer use the change of volume above the lower fixed point.',
      'සෙල්සියස් හා ෆැරන්හයිට් සමීකරණවලින් පොදු උෂ්ණමිතික ගුණය ඉවත් කරන්න.',
      'F = 32 + 9C/5 • C = 100(V − V₀)/(V₁₀₀ − V₀)',
    ],
    [
      'In a uniform capillary equal volume changes give equal changes in column length. Read the top of the column at eye level and subtract the ice point reading.',
      'ඒකාකාර කේශිකාවේ දිග වෙනස පරිමා වෙනසට සමානුපාතිකය. ඇස් මට්ටමින් කියවා අයිස් ලක්ෂ්‍ය පාඨාංකය අඩු කරන්න.',
      'C = 100(l − l₀)/(l₁₀₀ − l₀)',
    ],
    [
      'A wide bulb and narrow bore increase the length change per degree. A small bulb with a thin wall responds faster. Sensitivity and response time measure different properties.',
      'විශාල බල්බයක් හා පටු සිදුරක් සංවේදීතාව වැඩි කරයි. සිහින් බිත්ති ඇති කුඩා බල්බයක ප්‍රතිචාරය වේගවත්ය.',
      'Δh = ΔV/A • S = Δh/Δθ',
    ],
    [
      'Mercury is easily seen and does not wet clean glass. Alcohol can measure lower temperatures. The freezing and boiling points of the liquid limit the useful range.',
      'රසදිය වීදුරු තෙත් නොකරයි. අඩු උෂ්ණත්වවලට මධ්‍යසාර සුදුසුය. හිමාංකය හා තාපාංකය පරාසය සීමා කරයි.',
    ],
    [
      'A gas bulb is connected to a manometer. Adjust the reservoir until the gas returns to a fixed volume. Measure the absolute pressure at both calibration points.',
      'වායු පරිමාව නියත වන සේ සංචිතය සකසා ස්ථිර ලක්ෂ්‍ය දෙකේදී නිරපේක්ෂ පීඩනය මනින්න.',
      'C = 100(p − p₀)/(p₁₀₀ − p₀) • T ≈ 273.16p/p₃ K',
    ],
    [
      'Keep the liquid surface on the gas side at the reference mark. Compare the heights in the two limbs. The side with the lower liquid level has greater pressure.',
      'වායු පැත්තේ ද්‍රව මට්ටම සලකුණේ තබන්න. මට්ටම පහළ අංශයේ පීඩනය වැඩිය.',
      'p = pₐₜₘ ± ρgh',
    ],
    [
      'When atmospheric pressure is constant it cancels from the differences in pressure. Resistance can also serve as the measured property when its variation is reproducible.',
      'පීඩන වෙනස්කම් ගැනීමේදී නියත වායුගෝලීය පීඩනය කැපී යයි. ප්‍රතිරෝධය ද උෂ්ණමිතික ගුණයකි.',
      'C = 100(h − h₀)/(h₁₀₀ − h₀) • C = 100(R − R₀)/(R₁₀₀ − R₀)',
    ],
    [
      'In a platinum resistance thermometer the wire is insulated from its support. Allow it to reach thermal equilibrium. A small measuring current reduces heating of the wire.',
      'ප්ලැටිනම් කම්බිය පරිවරණය කර තාප සමතුලිතයට ඉඩ දෙන්න. කුඩා ධාරාවක් යොදා ස්වයං තාපනය අඩු කරන්න.',
      'R ≈ R₀(1 + αθ)',
    ],
    [
      'Platinum gives stable readings over a wide range. A thermocouple uses two unlike conductors joined at two junctions. Hold one junction at a known temperature.',
      'තාප යුග්මයේ අසමාන සන්නායක දෙකක් සන්ධි දෙකකදී සම්බන්ධ කරයි. එක් සන්ධියක් දන්නා උෂ්ණත්වයක තබයි.',
    ],
    [
      'A temperature difference between the junctions produces an electromotive force. Interchanging the hot and cold junctions reverses the direction of the current. The calibration depends on both metals.',
      'සන්ධි උෂ්ණත්ව වෙනසින් විද්‍යුත්ගාමක බලයක් ඇති වේ. උණු හා සිසිල් සන්ධි මාරු කළ විට ධාරාව ආපසු හැරේ.',
      'E = a + bθ + cθ²',
    ],
    [
      'Read the temperature corresponding to the measured voltage on the curved calibration graph. A small exposed junction responds rapidly and can measure the temperature of a small region.',
      'ක්‍රමාංකන වක්‍රයෙන් මනින ලද විභවයට අදාළ උෂ්ණත්වය කියවන්න. කුඩා සන්ධියක ප්‍රතිචාරය වේගවත්ය.',
    ],
    [
      'The resistance of a typical negative temperature coefficient thermistor falls steeply as it warms. Its sensitivity changes with temperature. Use a calibration curve for this nonlinear response.',
      'ඍණ උෂ්ණත්ව සංගුණකයක් ඇති තර්මිස්ටරය රත් වෙද්දී ප්‍රතිරෝධය ශීඝ්‍රයෙන් අඩු වේ. වක්‍රයෙන් අගය කියවන්න.',
      'ΔR/ΔT < 0',
    ],
    [
      'Extend the Celsius and Fahrenheit scales below the ice point. Find absolute zero in Fahrenheit and then solve for the temperature where both numerical readings coincide.',
      'නිරපේක්ෂ ශූන්‍යය ෆැරන්හයිට්වලින් සොයා පරිමාණ දෙකේ පාඨාංක සමාන වන උෂ්ණත්වය සොයන්න.',
      'F = 1.8C + 32 • −273.15 °C = −459.67 °F • C = F = −40',
    ],
    [
      'For a thermometer with errors at both fixed points subtract its lower reading before rescaling. A correction at only one end leaves a scale error.',
      'දෝෂ සහිත උෂ්ණත්වමානයේ පහළ පාඨාංකය අඩු කර නිවැරදි පරාසයට පරිවර්තනය කරන්න.',
      'C = 100(x − x₀)/(x₁₀₀ − x₀)',
    ],
    [
      'Use absolute pressures when calculating a gas temperature by the pressure ratio. Heating a solid generally increases the average separation of its particles.',
      'වායු උෂ්ණත්වයට නිරපේක්ෂ පීඩන අනුපාතය ගන්න. ඝනයක් රත් කළ විට සාමාන්‍යයෙන් අංශු පරතරය වැඩි වේ.',
      'T/T₃ = p/p₃ • T₃ ≈ 273.16 K',
    ],
    [
      'The length change is proportional to the original length and temperature rise for small changes. The coefficient of linear expansion is the fractional increase in length per degree.',
      'රේඛීය ප්‍රසාරණ සංගුණකය යනු අංශකයකට දිගේ භාගික වැඩිවීමයි.',
      'α = (L₂ − L₁)/(L₁ΔT) • L₂ = L₁(1 + αΔT)',
    ],
    [
      'Express both lengths in terms of the length at zero degrees. Eliminate this unknown length to find the coefficient from two measurements.',
      'උෂ්ණත්ව දෙකේ දිග සමීකරණවලින් අංශක ශූන්‍යයේ දිග ඉවත් කර සංගුණකය සොයන්න.',
      'L₁ = L₀(1 + αθ₁) • L₂ = L₀(1 + αθ₂) • α = (L₂ − L₁)/(L₁θ₂ − L₂θ₁)',
    ],
    [
      'Heat a rectangular sheet uniformly. Both sides expand. Multiply the new lengths and neglect the second order term to obtain the area coefficient.',
      'තහඩුවේ දෙපසම ප්‍රසාරණය වේ. නව දිග ගුණ කර දෙවන ගණයේ පදය නොසලකා හරින්න.',
      'A₂ = A₁(1 + αΔT)² ≈ A₁(1 + 2αΔT) • β ≈ 2α',
    ],
    [
      'Apply linear expansion to each edge of a cuboid. For an isotropic material the fractional volume increase is three times the fractional length increase.',
      'සමදිශ ඝනයක පරිමා ප්‍රසාරණ සංගුණකය රේඛීය සංගුණකය මෙන් තුන් ගුණයකි.',
      'V₂ = V₁(1 + αΔT)³ ≈ V₁(1 + 3αΔT) • γ ≈ 3α',
    ],
    [
      'A coiled wire expands along its entire length. A ring expands as if its hole were filled with the same material. Both the inner and outer diameters increase.',
      'දඟරයේ මුළු දිගම ප්‍රසාරණය වේ. රත් කළ වළල්ලේ ඇතුළු හා පිටත විෂ්කම්භ දෙකම වැඩි වේ.',
      'D₂ = D₁(1 + αΔT) • A₂ ≈ A₁(1 + 2αΔT)',
    ],
    [
      'The capacity of a hollow vessel increases on heating. Leave clearance between adjoining metal sections so that expansion does not buckle them.',
      'රත් කළ බඳුනේ ධාරිතාව වැඩි වේ. ලෝහ කොටස් නැමීම වැළැක්වීමට ප්‍රසාරණ හිඩැස් තබන්න.',
      'ΔV = 3αV₀ΔT',
    ],
    [
      'A heated bimetallic strip bends with the more expansive metal outside. A heated pendulum rod lengthens and its period increases. Use the square root approximation for small changes.',
      'ද්විලෝහ පටිය රත් කළ විට වැඩිපුර ප්‍රසාරණය වන ලෝහය පිටතට සිටී. අවලම්බයේ දිග හා ආවර්ත කාලය වැඩි වේ.',
      'T = 2π√(L/g) • ΔT/T ≈ αΔθ/2',
    ],
    [
      'A pendulum clock with a longer period loses time. Calculate the daily loss in seconds from the fractional change in period. Liquids have volume expansion but no fixed shape.',
      'ආවර්ත කාලය වැඩි වූ ඔරලෝසුව ප්‍රමාද වේ. භාගික වෙනස දිනක තත්පර ගණනින් ගුණ කරන්න.',
      'Δt ≈ 86400αΔθ/2 • V₂ = V₁(1 + γΔθ)',
    ],
    [
      'When a filled flask enters a hot bath the glass warms first and the level falls. The liquid then expands and the level rises. The final rise measures apparent expansion.',
      'පළමුව වීදුරුව ප්‍රසාරණය වී ද්‍රව මට්ටම පහළ යයි. පසුව ද්‍රවය ප්‍රසාරණය වී මට්ටම ඉහළ යයි.',
      'ΔVₐ = ΔVₗ − ΔVᵥ',
    ],
    [
      'Add the expansion of the container to the observed expansion to obtain the true expansion. At constant mass increasing volume reduces density.',
      'දෘශ්‍ය ප්‍රසාරණයට බඳුනේ ප්‍රසාරණය එක් කර සත්‍ය ප්‍රසාරණය සොයන්න. නියත ස්කන්ධයට පරිමාව වැඩි වෙද්දී ඝනත්වය අඩු වේ.',
      'γₗ = γₐ + 3α • ρ₂ = ρ₁/(1 + γₗΔT)',
    ],
    [
      'Water contracts on warming from zero to four degrees Celsius. Its volume is smallest and its density greatest at four degrees. In a freezing lake ice floats above the denser water.',
      '0 °C සිට 4 °C දක්වා රත් කරන විට ජලය සංකෝචනය වේ. 4 °C දී ඝනත්වය උපරිමය. අයිස් පාවේ.',
      'Vₘᵢₙ ↔ ρₘₐₓ',
    ],
    [
      'In Hope’s experiment a freezing mixture cools the middle of a tall vessel. Water near four degrees sinks. Further cooling makes water rise and the upper thermometer approaches zero.',
      'හෝප් පරීක්ෂණයේ මැද සිසිල් කළ විට 4 °C ජලය පහළ යයි. තවත් සිසිල් වූ ජලය ඉහළ යයි.',
      'Tᵦ ≈ 4 °C • Tₜ → 0 °C',
    ],
    [
      'Use the change in temperature with its sign. For a rod one metre long with a coefficient of sixteen parts per million per degree, ten degrees of warming adds sixteen hundredths of a millimetre.',
      'උෂ්ණත්ව වෙනසේ ලකුණ සලකන්න. දී ඇති මීටරයක දණ්ඩ අංශක දහයකින් රත් කළ විට 0.16 mm දිගු වේ.',
      'L₂ = 1000(1 + 16 × 10⁻⁶ × 10) mm = 1000.16 mm',
    ],
    [
      'For two rods with equal extensions cancel the common temperature rise. When two rods expand towards each other their extensions add to close the gap.',
      'සමාන දිග වැඩිවීම් සඳහා පොදු උෂ්ණත්ව වෙනස ඉවත් කරන්න. මුහුණට මුහුණ දිගුවන දඬු දෙකේ දිගු එකතු කරන්න.',
      'α₁L₁ = α₂L₂ • d = (α₁L₁ + α₂L₂)ΔT',
    ],
    [
      'For rods of different original lengths compare the final lengths directly. For liquid rising in a tube divide excess volume by the bore area.',
      'දඬුවල අවසාන දිග සසඳන්න. නළයේ ද්‍රව නැගීම සෙවීමට අතිරික්ත පරිමාව හරස්කඩ වර්ගඵලයෙන් බෙදන්න.',
      'L₁(1 + α₁ΔT) = L₂(1 + α₂ΔT) • Δh = ΔVₐ/A',
    ],
    [
      'The pitch and diameter of a freely expanding spring both change. Compare the same length before and after heating. Divide its fractional change by the temperature interval to obtain the coefficient.',
      'නිදහස් දුන්නක පොට අතර පරතරය හා විෂ්කම්භය වෙනස් වේ. දිගේ භාගික වෙනස උෂ්ණත්ව වෙනසින් බෙදන්න.',
      'α = (L₂/L₁ − 1)/ΔT',
    ],
    [
      'A filled vessel spills only the difference between the liquid expansion and the increase in capacity. For a spherical container use the original internal volume.',
      'ඉතිරෙන පරිමාව ද්‍රව ප්‍රසාරණය හා බඳුනේ ධාරිතා වැඩිවීම අතර වෙනසයි. ගෝලයට ඇතුළු අරය ගන්න.',
      'V₀ = 4πr³/3 • Vₛ = V₀(γₗ − 3α)ΔT',
    ],
    [
      'A solid immersed in a liquid displaces its own submerged volume. At the final temperature the expanded solid and liquid together occupy the available space.',
      'ගිලුණු ඝනය තම ගිලුණු පරිමාවට සමාන ද්‍රව පරිමාවක් විස්ථාපනය කරයි. අවසාන පරිමා එකතු කරන්න.',
      'Vₗ′ + Vₛ′ = Vᵥ′ • V′ = V(1 + γΔT)',
    ],
    [
      'For a thermometer bulb use the apparent volume coefficient. A narrower capillary gives a larger rise for the same volume change. Halving its diameter quadruples the rise.',
      'බල්බයට දෘශ්‍ය ප්‍රසාරණ සංගුණකය ගන්න. කේශිකා විෂ්කම්භය අඩක් කළ විට නැගීම සිව් ගුණ වේ.',
      'A = πd²/4 • Δh = 4V₀γₐΔT/(πd²)',
    ],
    [
      'Compare the volume changes of the bulb and its contents before calculating the length of the column. Keep volume and area in consistent units.',
      'බල්බයේ හා ද්‍රවයේ පරිමා වෙනස්කම් සසඳන්න. දිග සෙවීමේදී පරිමාව හා වර්ගඵලය සඳහා ගැළපෙන ඒකක යොදන්න.',
      'Δh = (ΔVₗ − ΔVᵦ)/A • d = √[4ΔVₐ/(πΔh)]',
    ],
    [
      'Subtract the two final volumes to find the liquid in the stem. In the next example gas molecules continually strike the container walls. Momentum transfer during collisions produces pressure.',
      'අවසාන පරිමා වෙනසෙන් නළයේ ද්‍රව පරිමාව ලැබේ. වායු අණු බිත්ති සමඟ ගැටී ගම්‍යතාව හුවමාරුවෙන් පීඩනය ඇති වේ.',
      'ΔV = 0.511 − 0.5035 = 0.0075 cm³ • p = F/A',
    ],
    [
      'A gas fills the available volume. Its state depends on pressure, absolute temperature and volume. To study one relationship keep the mass of gas and the third variable fixed.',
      'නියත වායු ස්කන්ධයක පීඩනය, පරිමාව හා නිරපේක්ෂ උෂ්ණත්වය අතරින් එකක් නියතව තබා අනෙක් දෙක සසඳන්න.',
    ],
    [
      'At constant temperature pressure varies inversely with volume. The pressure against volume graph is a hyperbola. Plot pressure against reciprocal volume for a straight line.',
      'බොයිල් නියමය අනුව නියත උෂ්ණත්වයේ පීඩනය පරිමාවට ප්‍රතිලෝමව සමානුපාතිකය. පරිමාවේ පරස්පරය ගත් විට සරල රේඛාවකි.',
      'pV = k • log p = log k − log V',
    ],
    [
      'Higher temperatures give higher isotherms for the same gas sample. At constant pressure volume increases in direct proportion to absolute temperature.',
      'වැඩි උෂ්ණත්වයට සමෝෂ්ණ වක්‍රය ඉහළය. නියත පීඩනයේ පරිමාව නිරපේක්ෂ උෂ්ණත්වයට සමානුපාතිකය.',
      'pV = nRT • V₁/T₁ = V₂/T₂',
    ],
    [
      'For the same amount of gas the steepest volume against temperature line corresponds to the lowest pressure. Extension of the Celsius lines gives a common intercept near absolute zero.',
      'අඩුම පීඩනයට පරිමා උෂ්ණත්ව රේඛාවේ අනුක්‍රමණය වැඩිය. දිගු කළ රේඛා නිරපේක්ෂ ශූන්‍යයේදී හමු වේ.',
      'V = V₀(1 + θ/273.15) • V/T = nR/p',
    ],
    [
      'At constant pressure the fractional volume change per degree at the ice point equals the reciprocal of its absolute temperature. At fixed volume the same relationship holds for pressure.',
      'අයිස් ලක්ෂ්‍යයේ අංශකයකට භාගික පරිමා වෙනස එහි නිරපේක්ෂ උෂ්ණත්වයේ පරස්පරයයි. නියත පරිමාවේ පීඩනයට ද එසේය.',
      '(V₁₀₀ − V₀)/(100V₀) ≈ 1/273 K⁻¹ • p₁/T₁ = p₂/T₂',
    ],
    [
      'For the same gas sample a smaller fixed volume gives a steeper pressure against temperature line. Convert the Celsius temperature to kelvin before taking a ratio.',
      'කුඩා නියත පරිමාවක පීඩන උෂ්ණත්ව රේඛාව වඩා ආනතය. අනුපාත සඳහා කෙල්වින් යොදන්න.',
      'p = p₀(1 + θ/273.15) • p/T = nR/V',
    ],
    [
      'Connect the initial and final states by an imaginary constant temperature step and a constant pressure step. Eliminate the intermediate volume to obtain the combined gas law.',
      'සමෝෂ්ණ හා සමපීඩන පියවර දෙකේ අතරමැදි පරිමාව ඉවත් කර සංයුක්ත වායු නියමය ලබාගන්න.',
      'p₁V₁/T₁ = p₂V₂/T₂ • pV = nRT',
    ],
    [
      'Use the molar volume at standard conditions to evaluate the gas constant. Replace the amount in moles by mass divided by molar mass to find the density.',
      'සම්මත මවුලික පරිමාවෙන් වායු නියතය සොයන්න. මවුල ගණන වෙනුවට ස්කන්ධය මවුලික ස්කන්ධයෙන් බෙදා යොදන්න.',
      'R ≈ (1.013 × 10⁵ × 0.0224)/273 ≈ 8.31 J mol⁻¹ K⁻¹ • ρ = pM/(RT)',
    ],
    [
      'The Boltzmann constant relates absolute temperature to energy per molecule. Above a liquid in a closed vessel evaporation and condensation can reach dynamic equilibrium. Saturated vapour pressure rises with temperature.',
      'බෝල්ට්ස්මාන් නියතය අණුවක ශක්තියට සම්බන්ධය. වාෂ්පීභවනය හා ඝනීභවනය සමතුලිත විට සන්තෘප්ත වාෂ්ප පීඩනය ලැබේ.',
      'kᵦ = R/Nₐ ≈ 1.38 × 10⁻²³ J K⁻¹ • pV = NkᵦT',
    ],
    [
      'Compare the pressure in a sealed limb containing vapour with the reference pressure using the difference in mercury levels. A liquid boils when its saturated vapour pressure equals external pressure.',
      'රසදිය මට්ටම් වෙනසෙන් වාෂ්ප පීඩනය සොයන්න. සන්තෘප්ත වාෂ්ප පීඩනය බාහිර පීඩනයට සමාන විට ද්‍රවය උතුරයි.',
      'Δp = ρgh • pₛ(Tᵦ) = pₑₓₜ',
    ],
    [
      'Compress unsaturated vapour slowly at fixed temperature. Its pressure rises until saturation. Further compression condenses vapour at constant pressure while both phases remain.',
      'සමෝෂ්ණ සම්පීඩනයේදී සන්තෘප්තිය තෙක් පීඩනය වැඩි වේ. ඉන්පසු කලා දෙකම තිබෙන තුරු නියත පීඩනයේ ඝනීභවනය වේ.',
      'pV ≈ constant → p = pₛ',
    ],
    [
      'In an inclined tube the pressure depends on the vertical height of the liquid column. The trapped gas volume depends on the length along the tube. Use these quantities separately.',
      'ආනත නළයේ පීඩනයට සිරස් උස ද වායු පරිමාවට නළය දිගේ දිග ද යොදන්න.',
      'h = l sin θ • V = Ax • (p₀ ± ρgh)Ax = nRT',
    ],
    [
      'In a refrigerator the compressor raises the pressure and temperature of the vapour. The outside coil rejects heat as the vapour condenses. After expansion the refrigerant evaporates in the cold coil and absorbs heat.',
      'ශීතකරණයේ සම්පීඩකයෙන් පීඩනය වැඩි වේ. පිටත දඟරයේ ඝනීභවනයෙන් තාපය පිටවේ. ඇතුළත වාෂ්පීභවනයෙන් තාපය අවශෝෂණය වේ.',
      'Qₕ = Q꜀ + W',
    ],
    [
      'Absolute humidity is the mass of water vapour per unit volume. Relative humidity compares the actual vapour pressure with saturation at the same temperature. Cooling to the dew point produces saturation.',
      'නිරපේක්ෂ ආර්ද්‍රතාව ඒකක පරිමාවක ජල වාෂ්ප ස්කන්ධයයි. සාපේක්ෂ ආර්ද්‍රතාවට එම උෂ්ණත්වයේ සන්තෘප්ත පීඩනය සමඟ සසඳන්න. පිනි අංකයේදී සන්තෘප්තය.',
      'ρᵥ = mᵥ/V • RH = 100pᵥ/pₛ %',
    ],
    [
      'For two connected containers calculate the initial amount of gas in each. The total remains constant when the tap opens. At equilibrium use one common pressure and the appropriate temperature for each container.',
      'කරාමය විවෘත කළ ද බඳුන් දෙකේ මුළු මවුල ගණන නියතය. අවසානයේ පොදු පීඩනය හා වෙන වෙනම උෂ්ණත්ව යොදන්න.',
      'n = p₁V₁/(RT₁) + p₂V₂/(RT₂) • p = nR/(V₁/T₁′ + V₂/T₂′)',
    ],
    [
      'Use the molar mass in kilograms per mole when calculating gas density in SI units. In thermodynamics a boundary separates the chosen system from its surroundings. An isolated system exchanges neither matter nor energy.',
      'ඝනත්වයට මවුලික ස්කන්ධය kg mol⁻¹ වලින් යොදන්න. ඒකලිත පද්ධතියක් පරිසරය සමඟ ද්‍රව්‍ය හෝ ශක්තිය හුවමාරු නොකරයි.',
      'ρ = pM/(RT)',
    ],
    [
      'A gas expands against a piston. Multiply pressure by piston area to get force and multiply force by displacement to get work. Work done by the gas is positive for expansion.',
      'පීඩනය පිස්ටන වර්ගඵලයෙන් ගුණ කළ විට බලය ලැබේ. ප්‍රසාරණයේදී වායුව කරන කාර්යය ධනය.',
      'F = pA • ΔV = AΔx • W = p(V₂ − V₁)',
    ],
    [
      'For varying pressure divide the area under the pressure against volume curve into narrow strips. Add their areas to obtain work. Heat supplied increases internal energy or provides external work.',
      'පීඩන පරිමා වක්‍රය යට වර්ගඵලයෙන් කාර්යය ලැබේ. සැපයූ තාපය අභ්‍යන්තර ශක්ති වැඩිවීමට හා බාහිර කාර්යයට වැය වේ.',
      'dW = p dV • W = ∫p dV • Q = ΔU + W',
    ],
    [
      'A rigid container permits no volume work. At constant pressure part of the heat supplied moves the piston. For a complete cycle the internal energy returns to its initial value.',
      'දෘඪ බඳුනක පරිමා කාර්යය ශූන්‍යය. නියත පීඩනයේ පිස්ටනය චලනය වේ. සම්පූර්ණ චක්‍රයක අභ්‍යන්තර ශක්ති වෙනස ශූන්‍යය.',
      'V fixed ⇒ Q = ΔU • p fixed ⇒ Q = ΔU + pΔV • ΔUcycle = 0',
    ],
    [
      'For an adiabatic process no heat crosses the boundary. Compression raises internal energy and expansion lowers it. For an ideal gas at constant temperature the heat supplied equals the work done.',
      'තාප පරිවරණය කළ ක්‍රියාවලියේ තාප හුවමාරුවක් නැත. සම්පීඩනයෙන් අභ්‍යන්තර ශක්තිය වැඩි වේ. පරිපූර්ණ වායුවක සමෝෂ්ණ ක්‍රියාවලියේ සැපයූ තාපය කාර්යයට සමානය.',
      'Q = 0 ⇒ ΔU = −W • ΔT = 0 ⇒ ΔU = 0 ⇒ Q = W',
    ],
  ],
  waves: [
    [
      'A pendulum, a mass on a spring and liquid in a U-tube move repeatedly about a stable equilibrium. One complete oscillation returns to the same position and direction.',
      'අවලම්බය, දුන්නක ස්කන්ධය හා යූ නළයක ද්‍රවය ස්ථායී සමතුලිත පිහිටීම වටා නැවත නැවත දෝලනය වේ.',
    ],
    [
      'Displace a horizontal spring from equilibrium. Its restoring force is proportional to displacement and directed back towards equilibrium.',
      'තිරස් දුන්නක යථාස්ථාපන බලය විස්ථාපනයට සමානුපාතිකව එයට විරුද්ධව ක්‍රියා කරයි.',
      'F = −kx • a = −(k/m)x',
    ],
    [
      'Amplitude is the greatest displacement from equilibrium. Measure several complete oscillations to obtain the period and its reciprocal frequency.',
      'සමතුලිත පිහිටීමෙන් උපරිම විස්ථාපනය විස්තාරයයි. දෝලන කිහිපයක කාලය ගණනින් බෙදා ආවර්ත කාලය ගන්න.',
      'T = t/N • f = 1/T • ω = 2πf',
    ],
    [
      'Project a point moving uniformly around a circle onto a diameter. The radius becomes the amplitude and the angle swept determines the phase.',
      'ඒකාකාර වෘත්ත චලිතයක ලක්ෂ්‍යයක් විෂ්කම්භය මත ප්‍රක්ෂේපණය කළ විට විස්තාරය අරයට සමාන වේ.',
      'x = A sin(ωt + φ)',
    ],
    [
      'Project the centripetal acceleration onto the same diameter. The resulting acceleration always points towards the origin.',
      'කේන්ද්‍රාභිමුඛ ත්වරණයේ විෂ්කම්භය දිගේ සංරචකය සෑම විටම සමතුලිත පිහිටීම දෙසටය.',
      'a = −Aω² sin(ωt + φ) = −ω²x',
    ],
    [
      'Compare the restoring force of a spring with the general harmonic equation. A larger mass increases the period while a stiffer spring reduces it.',
      'දුනු බලය සරල අනුවර්තී චලිත සමීකරණය හා සසඳන්න. ස්කන්ධය වැඩි කළ විට ආවර්ත කාලය වැඩි වේ.',
      'ω² = k/m • T = 2π√(m/k)',
    ],
    [
      'For a hanging mass the equilibrium extension balances its weight. Measure additional displacement from this stretched position to remove the constant weight term.',
      'සිරස් දුන්නේ සමතුලිත විතතියෙන් බර තුලනය වේ. අමතර විස්ථාපනය එම පිහිටීමෙන් මනින්න.',
      'kΔℓ = mg • F = mg − k(Δℓ + x) = −kx',
    ],
    [
      'For a simple pendulum the tangential restoring force is the component of weight. At small angles the arc displacement is proportional to the angle in radians.',
      'සරල අවලම්බයේ යථාස්ථාපන බලය බරේ ස්පර්ශක සංරචකයයි. කුඩා කෝණ සඳහා එය විස්ථාපනයට සමානුපාතිකය.',
      'sin θ ≈ θ • a ≈ −gx/L • T ≈ 2π√(L/g)',
    ],
    [
      'The initial position of the rotating radius sets the phase constant. Choose a sine or cosine form consistent with the initial velocity direction.',
      'භ්‍රමණ අරයේ මුල් පිහිටීමෙන් කලා නියතය ලැබේ. ආරම්භක තත්ත්වයට ගැළපෙන සයින් හෝ කෝසයින් ශ්‍රිතය තෝරන්න.',
      'x₀ = A sin φ • v₀ = Aω cos φ',
    ],
    [
      'Compare displacement, velocity and acceleration graphs. Velocity leads displacement by one quarter cycle and acceleration is opposite in phase to displacement.',
      'ප්‍රවේගය විස්ථාපනයට වඩා වට කාලයෙන් හතරෙන් එකක් ඉදිරියෙනි. ත්වරණය විස්ථාපනයට විරුද්ධ කලාවේය.',
      'v = Aω cos(ωt + φ) • a = −ω²x',
    ],
    [
      'The spring mass has maximum speed at equilibrium and zero speed at the extremes. Eliminating time gives the speed at either side of equilibrium.',
      'දුන්නට බැඳි ස්කන්ධයේ වේගය සමතුලිත පිහිටීමේදී උපරිමය. අන්ත දෙකේදී ශූන්‍යය.',
      'v² = ω²(A² − x²)',
    ],
    [
      'A plot of velocity against displacement is an ellipse. The acceleration against displacement graph is a straight line with negative slope.',
      'විස්ථාපනයට එරෙහි ප්‍රවේග ප්‍රස්තාරය ඉලිප්සයකි. ත්වරණ ප්‍රස්තාරය ඍණ අනුක්‍රමණයකින් යුතු සරල රේඛාවකි.',
      'x²/A² + v²/(Aω)² = 1 • a/x = −ω²',
    ],
    [
      'Tabulate the signs of displacement, velocity and acceleration for each quarter cycle. At a turning point the velocity changes sign while the acceleration points inward.',
      'වටයෙන් කාල බැගින් විස්ථාපන, ප්‍රවේග හා ත්වරණ ලකුණු ලියන්න. හැරවුම් ලක්ෂ්‍යයේ ප්‍රවේගය ශූන්‍යය.',
    ],
    [
      'The kinetic and potential energies exchange twice per oscillation. They are equal at two symmetric positions.',
      'එක් දෝලනයකදී චාලක හා විභව ශක්ති දෙවරක් හුවමාරු වේ. සමමිතික පිහිටීම් දෙකක ඒවා සමානය.',
      'E = ½kA² • U = ½kx² • K = ½k(A² − x²) • x = ±A/√2',
    ],
    [
      'An ideal free oscillator maintains its amplitude. With damping the amplitude envelope decreases because mechanical energy is transferred to the surroundings.',
      'පරිපූර්ණ නිදහස් දෝලනයේ විස්තාරය නියතය. පරිමන්දිත දෝලනයේ විස්තාරය කාලය සමඟ අඩු වේ.',
    ],
    [
      'Periodic driving supplies energy to compensate for losses. After the initial transient the oscillator follows the driving frequency.',
      'බාහිර ආවර්තී බලයකින් ශක්ති හානි පිරිමැසේ. ස්ථාවර වූ පසු දෝලනය ගාමක සංඛ්‍යාතයෙන් සිදුවේ.',
    ],
    [
      'Resonance occurs when periodic driving produces a large response near the natural frequency. The natural frequency of a spring depends on stiffness and mass.',
      'ගාමක සංඛ්‍යාතය ස්වාභාවික සංඛ්‍යාතයට ආසන්න විට විශාල විස්තාරයක් ලැබීම අනුනාදයයි.',
      'f₀ = √(k/m)/(2π)',
    ],
    [
      'Pendulums of matching length on a common support exchange energy strongly. Greater damping lowers and broadens the resonance peak.',
      'පොදු ආධාරකයක සමාන දිග අවලම්බ අතර ශක්තිය හොඳින් හුවමාරු වේ. පරිමන්දනය වැඩි විට අනුනාද විස්තාරය අඩු වේ.',
    ],
    [
      'Read the coefficient of negative displacement in the acceleration equation as angular frequency squared. Divide the angular frequency by a full turn.',
      'ත්වරණ සමීකරණයේ ඍණ විස්ථාපනයේ සංගුණකය කෝණික සංඛ්‍යාතයේ වර්ගයයි.',
      'a = −6400π²x • ω = 80π rad s⁻¹ • f = 40 Hz',
    ],
    [
      'Read amplitude from the largest ordinate and period from successive positive peaks. The steepest slope of the displacement graph gives the maximum speed.',
      'උපරිම විස්ථාපනයෙන් විස්තාරයත් යාබද ධන ශීර්ෂ අතර කාලයෙන් ආවර්ත කාලයත් ගන්න.',
      'vₘₐₓ = Aω • aₘₐₓ = Aω²',
    ],
    [
      'For a specified fraction of amplitude substitute the displacement into the speed equation. The positive and negative roots describe opposite travel directions.',
      'විස්තාරයේ දී ඇති භාගය විස්ථාපනය ලෙස වේග සමීකරණයට ආදේශ කරන්න.',
      'x = A/2 ⇒ v = ±√3 Aω/2',
    ],
    [
      'For an oscillating support the normal force changes throughout the cycle. Contact becomes marginal when the greatest downward acceleration equals gravity.',
      'දෝලනය වන ආධාරකයේ අභිලම්බ ප්‍රතික්‍රියාව කාලය සමඟ වෙනස් වේ. එය ශූන්‍යයේදී ස්පර්ශය ගිලිහෙන සීමාවට එයි.',
      'R = m(g + a) • Aω² = g',
    ],
    [
      'For motion starting at equilibrium use the first positive sine angle giving the required displacement. Equal time intervals do not correspond to equal distances.',
      'සමතුලිතයෙන් ධන දිශාවට ඇරඹේ නම් අවශ්‍ය විස්ථාපනය දෙන මුල් ධන සයින් කෝණය තෝරන්න.',
      'x(T/8) = A/√2 • x(T/12) = A/2',
    ],
    [
      'Two vertical springs supporting the same load in parallel undergo equal extensions. Their forces add and the period decreases.',
      'සමාන්තර සිරස් දුනු දෙකේ විතති සමානය. බල එකතු වන නිසා දුනු නියත එකතු වේ.',
      'kₚ = k₁ + k₂ • Tₚ = 2π√(m/kₚ)',
    ],
    [
      'Springs in series carry the same force and their extensions add. Two identical springs in series have half the stiffness of one.',
      'ශ්‍රේණිගත දුනු දෙකේ බල සමානය. විතති එකතු වන නිසා සමාන දුනු දෙකේ සමක නියතය අඩකි.',
      '1/kₛ = 1/k₁ + 1/k₂ • Tₛ = √2 T₁',
    ],
    [
      'A pendulum in an accelerating lift responds to effective gravity. Downward acceleration increases the period and upward acceleration decreases it.',
      'සෝපානයක අවලම්බයට සඵල ගුරුත්වය යොදන්න. පහළට ත්වරණය වීමෙන් ආවර්ත කාලය වැඩි වේ.',
      'T = 2π√(L/(g ± a))',
    ],
    [
      'A wave transfers energy and information through a disturbance. In a mechanical wave neighbouring particles interact while oscillating near their equilibrium positions.',
      'තරංගයක් කැළඹීමක් මගින් ශක්තිය හා තොරතුරු ගෙනයයි. යාන්ත්‍රික තරංගයක අසල්වැසි අංශු දෝලනය වේ.',
    ],
    [
      'In a transverse wave particles move perpendicular to propagation. In a longitudinal wave they move along the propagation axis, forming compressions and rarefactions.',
      'තීර්යක් තරංගයේ අංශු චලිතය ප්‍රචාරණයට ලම්බය. අන්වායාම තරංගයේ එය සමාන්තරය.',
    ],
    [
      'On a displacement against distance graph measure the separation of neighbouring points in the same phase. The distance between consecutive crests is one wavelength.',
      'විස්ථාපන දුර ප්‍රස්තාරයේ එකම කලාවේ යාබද ලක්ෂ්‍ය අතර දුර තරංග ආයාමයයි.',
      'Δφ = 2πΔx/λ',
    ],
    [
      'During one period the waveform advances one wavelength. Distinguish propagation speed from the changing transverse velocity of an individual particle.',
      'එක් ආවර්ත කාලයකදී තරංගය එක් තරංග ආයාමයක් ඉදිරියට යයි. අංශු වේගය හා තරංග වේගය වෙන් කරන්න.',
      'v = λ/T = fλ',
    ],
    [
      'A crest travels one wavelength during one period. Mark consecutive points in the same phase on the displacement graph to measure this distance.',
      'එක් ආවර්තයකින් ශීර්ෂය ගමන් කරන දුර මැන එකම කලාවේ අනුයාත ලක්ෂ්‍ය ලකුණු කරන්න.',
      'v = λ/T = fλ',
    ],
    [
      'A displacement versus distance graph shows many particles at one instant. A displacement versus time graph follows one particle at a fixed position.',
      'දුර ප්‍රස්තාරය එකම මොහොතේ අංශු රැසක් ද කාල ප්‍රස්තාරය එකම අංශුව විවිධ මොහොතවල ද පෙන්වයි.',
      'Δx = λ • Δt = T',
    ],
    [
      'Follow the advancing end of a wave train after each quarter period. Behind the front each point oscillates vertically while the disturbance moves horizontally.',
      'සෑම කාර්තු ආවර්තයකටම පසු තරංග පෙළේ ඉදිරි කෙළවර ලකුණු කර ඊට පිටුපස දෝලන අඳින්න.',
      'vT/4 = λ/4',
    ],
    [
      'To find the direction of motion of a particle, compare its heights on two successive profiles at the same position. After a full period the original profile returns.',
      'එකම ස්ථානයේ අනුයාත තරංග හැඩ දෙකේ උස සසඳා අංශුව චලනය වන දිශාව සොයන්න.',
      'y(x,t + T) = y(x,t)',
    ],
    [
      'In a longitudinal sound wave particles move parallel to the direction of propagation. As the vibrating source moves forward it pushes neighbouring particles closer together.',
      'අන්වායාම ධ්වනි තරංගයේ අංශු ප්‍රචාරණ දිශාවට සමාන්තරව දෝලනය වේ.',
    ],
    [
      'The tuning fork creates alternating regions of high and low density. Pressure and density vary together. Maximum compression occurs at a zero of the displacement curve with negative slope.',
      'සරසුලෙන් මාරුවෙන් මාරුවට සම්පීඩන හා විරලන ඇති වේ. පීඩනය හා ඝනත්වය එකම කලාවේ වෙනස් වේ.',
      'Δφ = π/2',
    ],
    [
      'A stretched spring demonstrates both types of motion. Shake its end sideways for a transverse wave or push and pull along the spring for a longitudinal wave.',
      'ඇදූ දුන්නක කෙළවර පැත්තට සෙලවීමෙන් තීර්යක් තරංග ද දිග දිගේ සෙලවීමෙන් අන්වායාම තරංග ද ලැබේ.',
    ],
    [
      'A pulse returning from a rigid support is inverted on a string. Compare the motion at the end of a spring for a reflected compression and a reflected rarefaction.',
      'තන්තුවක ස්ථිර අගින් පරාවර්තනය වන ස්පන්දය පෙරළේ. නිදහස් අගකින් එසේ නොවේ.',
    ],
    [
      'In reflection the wave travels back through the original medium. At a junction its energy can be divided between a reflected wave and a transmitted wave.',
      'පරාවර්තනයෙන් තරංගය මුල් මාධ්‍යයටම ආපසු යයි. සන්ධියකදී ශක්තිය පරාවර්තනය හා සම්ප්‍රේෂණය අතර බෙදේ.',
    ],
    [
      'In shallow water the speed depends on the water depth. A pulse crossing from deep to shallow water slows down and its wavelength becomes shorter.',
      'නොගැඹුරු ජලයේ තරංග වේගය ගැඹුර මත රඳා පවතී. නොගැඹුරු දෙසට යන විට වේගය අඩු වේ.',
      'v = √(gh) • v₂/v₁ = √(h₂/h₁)',
    ],
    [
      'As waves approach the sloping beach, the wavefronts come closer together. On a composite string compare the heights and directions of the reflected and transmitted pulses.',
      'වෙරළට ළඟා වන විට තරංග පෙරමුණු ළං වේ. සංයුක්ත තන්තුවේ වේගය ඒකක දිගෙහි ස්කන්ධය අනුව වෙනස් වේ.',
      'λ₂/λ₁ = v₂/v₁',
    ],
    [
      'Superpose two sinusoidal waves by adding the displacements at the same position and instant. Equal amplitudes reinforce in phase and cancel in opposite phase.',
      'අධිස්ථාපනයේදී එකම තැන එකම මොහොතේ තරංග දෙකේ විස්ථාපන ලකුණු සහිතව එකතු කරන්න.',
      'y = y₁ + y₂ • 2A • 0',
    ],
    [
      'The diagrams add two cycles point by point. Two crests produce a larger crest. A trough and a smaller crest give a trough whose depth is the difference of their magnitudes.',
      'ශීර්ෂ දෙකක් එක්ව විශාල ශීර්ෂයක් සාදයි. සමාන විශාලත්වයේ ශීර්ෂයක් හා නිම්නයක් අවලංගු වේ.',
    ],
    [
      'Two approaching pulses overlap briefly and then continue with their original shapes. On the spring, follow each pulse past the other to distinguish the resultant from the individual pulses.',
      'ළඟා වන ස්පන්ද දෙක තාවකාලිකව අතිච්ඡාදනය වී පසුව මුල් හැඩයෙන් ඉදිරියට යයි.',
    ],
    [
      'Sound spreads around an obstruction and through a doorway. Compare the angular spreading of waves of different wavelengths emerging through the same opening.',
      'බාධකයක් වටා හා දොරක් තුළින් ශබ්දය පැතිරීම විවර්තනයයි. දිගු තරංග වඩාත් පැතිරේ.',
      'λ = v/f',
    ],
    [
      'Circular arcs represent waves spreading beyond a narrow slit. A wide slit gives a nearly straight central wavefront with curvature near each edge.',
      'පටු විවරයකින් පසු තරංග පෙරමුණු වෘත්ත චාප මෙන් පැතිරේ. පළල් විවරයක මැද කොටස ආසන්නව සෘජුය.',
      'd ≈ λ • d ≫ λ',
    ],
    [
      'Compare the shadow of an obstacle with the region reached by diffracted waves. At the same frequency a sound wave has a longer wavelength in water than in air.',
      'බාධකයේ ජ්‍යාමිතික සෙවණට විවර්තනය වූ තරංග ඇතුළු වන ප්‍රමාණය සසඳන්න.',
      '340/340 = 1 m • 1500/340 ≈ 4.41 m',
    ],
    [
      'For a marked point on a string, find when the front arrives by dividing its distance from the source by wave speed. Use the separation of successive crests to calculate frequency.',
      'තන්තුවේ ලක්ෂ්‍යයට පෙරමුණ ළඟා වන කාලය සෙවීමට ප්‍රභවයේ සිට දුර තරංග වේගයෙන් බෙදන්න.',
      't = x/v • f = v/λ',
    ],
    [
      'Draw the profile a short time later by shifting each point in the direction of travel. A quarter cycle shift puts a crest at a former zero crossing.',
      'පසු මොහොතක හැඩයට මුල් වක්‍රය ප්‍රචාරණ දිශාවට මාරු කරන්න. ආවර්තයෙන් හතරෙන් එකට තරංග ආයාමයෙන් හතරෙන් එකකි.',
      'Δx = vΔt • Δt = T/4',
    ],
    [
      'Compare the labelled points on one sinusoidal curve. Points one wavelength apart have the same displacement and velocity, while those half a wavelength apart have opposite phases.',
      'තරංග ආයාමයක දුරින් ඇති ලක්ෂ්‍ය එකම කලාවේය. අර්ධ තරංග ආයාමයක දුරින් ඇති ඒවා විරුද්ධ කලාවේය.',
      'Δφ = 2πΔx/λ',
    ],
    [
      'Two paths from coherent sources give reinforcement or cancellation according to their difference in length. Track partial cycles at the beginning and end of overlapping trains.',
      'කලා සමපාත ප්‍රභව දෙකක පථ අන්තරය පූර්ණ තරංග ආයාම ගණනක් නම් ශක්තිමත් වීම සිදුවේ.',
      'Δr = nλ • Δr = (n + ½)λ',
    ],
    [
      'For two approaching pulses mark the leading and trailing edges after the stated time. Only the region common to both pulses requires addition of displacements.',
      'ළඟා වන ස්පන්දවල ඉදිරි හා පසු දාර දී ඇති කාලයෙන් පසු ලකුණු කරන්න. පොදු ප්‍රදේශයේ පමණක් විස්ථාපන එකතු කරන්න.',
      'x₁′ = x₁ + vt • x₂′ = x₂ − vt',
    ],
    [
      'When a rectangular pulse overlaps a curved pulse, add the constant height only across the width of the rectangle. Keep the abrupt steps at its edges.',
      'වක්‍ර ස්පන්දයට සෘජුකෝණාස්‍ර ස්පන්දයේ නියත උස එකතු කරන්නේ එහි පළල තුළ පමණි.',
    ],
    [
      'At a fixed wall construct an inverted mirror pulse behind the wall. Add it to the incident pulse and retain the part on the physical string. The end stays at zero displacement.',
      'ස්ථිර බිත්තිය පිටුපස පෙරළූ දර්පණ ස්පන්දයක් ඇඳ ආපතන ස්පන්දයට එකතු කරන්න. බිත්තියේ විස්ථාපනය ශූන්‍යය.',
      'y(0,t) = 0',
    ],
    [
      'A flat pulse and a rounded pulse of opposite signs can leave a central dip between two peaks. Beyond a gap draw concentric wavefronts with centres at the opening.',
      'විරුද්ධ ලකුණු ඇති පැතලි හා වටකුරු ස්පන්ද එකතු වන විට ශීර්ෂ දෙකක් අතර අවපාතයක් සෑදිය හැකිය.',
    ],
    [
      'Count the spaces between successive wavefronts across the marked distance. Compare their separation on either side of a boundary and draw circular fronts from the slit.',
      'ලකුණු කළ දුර තුළ තරංග පෙරමුණු අතර හිඩැස් ගණන ගණන් කර පරතරය සසඳන්න.',
      'λ = L/N',
    ],
    [
      'A liquid column in a uniform U-tube moves under the restoring force due to the difference between the two levels. The moving mass includes the entire length of liquid.',
      'ඒකාකාර යූ නළයක ද්‍රව මට්ටම් වෙනසින් ඇතිවන පීඩන වෙනස යථාස්ථාපන බලය සපයයි.',
      'F = −2ρAgx • m = ρAL • T = 2π√(L/2g)',
    ],
    [
      'Displace a suspended mass slightly and release it. Resolve the weight along the direction of motion and use the small angle approximation to obtain the period.',
      'එල්ලූ ස්කන්ධය මඳක් විස්ථාපනය කර මුදාහරින්න. බර චලිත දිශාවට විභේදනය කර යථාස්ථාපන බලය ගන්න.',
      'sin θ ≈ x/l • a ≈ −gx/l • T = 2π√(l/g)',
    ],
    [
      'Two sounds close in frequency alternately reinforce and weaken each other. The listener hears a periodic increase and decrease of loudness called beats.',
      'ආසන්න සංඛ්‍යාත සහිත ශබ්ද දෙකක් එක්ව මාරුවෙන් මාරුවට ප්‍රබල හා දුබල වේ. මෙය නුගැසුමයි.',
      'fᵦ = abs(f₁ − f₂)',
    ],
    [
      'Add the two sinusoidal traces at equal times. The rapid oscillations lie inside a slowly changing envelope. Each pair of adjacent loud maxima defines one beat interval.',
      'සමාන කාලවල සයිනාකාර වක්‍ර දෙක එකතු කරන්න. වේගවත් දෝලන සෙමින් වෙනස් වන විස්තාර ආවරණයක් තුළ පවතී.',
      'y = 2A cos[π(f₁ − f₂)t] sin[π(f₁ + f₂)t]',
    ],
    [
      'A beat occurs each time the faster fork completes one more oscillation than the slower one. The pitch heard is near the average of the two frequencies.',
      'වේගවත් සරසුල අනෙකට වඩා එක් අමතර දෝලනයක් කරන සෑම විටම නුගැසුමක් ඇති වේ.',
      'Tᵦ = 1/abs(f₁ − f₂) • f̄ = (f₁ + f₂)/2',
    ],
    [
      'A measured beat frequency gives two possible frequencies for the unknown fork. Loading one prong with wax reduces the frequency. Repeat the measurement to choose between the two values.',
      'නුගැසුම් සංඛ්‍යාතයෙන් නොදන්නා සරසුලට අගයන් දෙකක් ලැබේ. දතකට බරක් යෙදීමෙන් සංඛ්‍යාතය අඩු වේ.',
      'fₓ = f₀ ± fᵦ',
    ],
    [
      'Write down both candidates for a fork beating against the standard. If the beat rate decreases after a slight loading of the unknown fork, its original frequency was higher.',
      'සම්මත සරසුල සමඟ ලැබෙන නුගැසුම් සඳහා හැකි සංඛ්‍යාත දෙක ලියන්න. බර යෙදීමෙන් නුගැසුම් අඩුවේ නම් මුල් සංඛ්‍යාතය වැඩි අගයයි.',
      'fₓ > f₀ ⇒ fᵦ′ < fᵦ',
    ],
    [
      'Filing the ends of the prongs increases the frequency. Compare the change in the beat count with that caused by adding mass. Check that the frequencies have not crossed.',
      'සරසුලේ දත් අග පීරි ගෑමෙන් සංඛ්‍යාතය වැඩි වේ. නුගැසුම් ගණනේ වෙනසින් නිවැරදි අගය තෝරන්න.',
    ],
    [
      'If the time for a fixed number of beats is known, first convert it to beats per second. For successive tests use the same unknown frequency in both difference equations.',
      'නුගැසුම් ගණන ගතවූ කාලයෙන් බෙදා තත්පරයට නුගැසුම් ගණන සොයන්න.',
      'fᵦ = N/t • abs(fₓ − f₁) = N₁/t₁',
    ],
    [
      'Two identical waves travelling in opposite directions can form a stationary wave. The arrows show vibration amplitude growing from zero at a node to a maximum at an antinode.',
      'සමාන තරංග දෙකක් විරුද්ධ දිශාවලට ගමන් කර අධිස්ථාපනයෙන් ස්ථාවර තරංගයක් සෑදිය හැකිය.',
      'Aₘₐₓ = 2A',
    ],
    [
      'In successive snapshots the loops flatten and then reappear inverted. All particles cross equilibrium together. The nodes remain fixed throughout the cycle.',
      'ස්ථාවර තරංගයේ පුඩු සමතලා වී පෙරළී නැවත පෙනේ. දෝලනය වන සියලු අංශු එකවර සමතුලිතය පසු කරයි.',
      'Δt = T/4 • NN = λ/2',
    ],
    [
      'In a stationary sound wave the air is most strongly compressed near a displacement node. Where displacement amplitude is greatest the pressure variation is zero.',
      'ස්ථාවර ධ්වනි තරංගයක විස්ථාපන නිෂ්පන්දය අසල පීඩන විචලනය උපරිමය. එතැන පීඩන ප්‍රස්පන්දයකි.',
      'Δx = λ/4',
    ],
    [
      'Particles within a single loop vibrate in phase with different amplitudes. Particles on opposite sides of a node vibrate in opposite phases. No net energy flows along an ideal stationary wave.',
      'එකම පුඩුවේ අංශු විවිධ විස්තාර ඇතිව එකම කලාවේ දෝලනය වේ. යාබද පුඩු විරුද්ධ කලාවේය.',
      'Δφ = π',
    ],
    [
      'Compare a progressive wave with a stationary wave by following a crest, the amplitude at each point, the phase of neighbouring particles and the direction of energy transfer.',
      'ශීර්ෂ ගමන, එක් එක් ස්ථානයේ විස්තාරය හා ශක්ති ප්‍රවාහය අනුව ප්‍රගාමී හා ස්ථාවර තරංග සසඳන්න.',
    ],
    [
      'Wave speed depends on the restoring property of the medium and its inertia. For longitudinal waves in a thin solid rod use Young’s modulus. For a liquid use its bulk modulus.',
      'තරංග වේගය මාධ්‍යයේ ප්‍රත්‍යාස්ථ ගුණය හා අවස්ථිතිය මත රඳා පවතී.',
      'v = √(Y/ρ) • v = √(B/ρ)',
    ],
    [
      'Rapid sound compressions in a gas are approximately adiabatic. The ratio of heat capacities corrects the isothermal speed estimate. Use the ideal gas equation to eliminate density.',
      'වායුවක ඉක්මන් ධ්වනි සම්පීඩන ආසන්නව ස්ථිරතාපීය වේ. තාප ධාරිතා අනුපාතය යොදන්න.',
      'γ = Cₚ/Cᵥ • v = √(γp/ρ) • p/ρ = RT/M',
    ],
    [
      'For the same gas compare sound speeds using absolute temperatures. At fixed temperature and composition increasing pressure raises density in the same ratio.',
      'එකම වායුවේ ධ්වනි වේග සැසඳීමට නිරපේක්ෂ උෂ්ණත්ව ගන්න. නියත උෂ්ණත්වයේදී පීඩනය වෙනස් කිරීමෙන් පමණක් වේගය වෙනස් නොවේ.',
      'v = √(γRT/M) • v₂/v₁ = √(T₂/T₁)',
    ],
    [
      'Warm air carries sound faster than cold air. At the same pressure and temperature humid air has a smaller mean molar mass than dry air, which also increases the sound speed.',
      'උණුසුම් වාතයේ ධ්වනි වේගය වැඩිය. එකම පීඩනය හා උෂ්ණත්වයේ තෙත් වාතයේ ඝනත්වය අඩුය.',
    ],
    [
      'A string fixed at both ends fits a whole number of half wavelengths between the supports. The first four patterns contain one, two, three and four loops.',
      'දෙකෙළවර සවි කළ තන්තුවේ දිගට අර්ධ තරංග ආයාම පූර්ණ ගණනක් ගැළපේ.',
      'L = nλ/2 • fₙ = n√(F/μ)/(2L)',
    ],
    [
      'The fundamental is the lowest permitted frequency of vibration. Higher normal modes are overtones. Identify each mode by counting the internal nodes and checking the end conditions.',
      'ඉඩ ඇති අඩුම සංඛ්‍යාතය මූලික සංඛ්‍යාතයයි. ඊට ඉහළ ස්වාභාවික කම්පන උපරිතාන වේ.',
    ],
    [
      'With one fixed and one free end, a node and an antinode are required. Fit successive odd numbers of quarter wavelengths into the length of a rod.',
      'එක් අගක් ස්ථිරව හා අනෙක නිදහස්ව ඇති විට නිෂ්පන්දයක සිට ප්‍රස්පන්දයකට කාර්තු තරංග ආයාම ඔත්තේ ගණනක් ගැළපේ.',
      'L = (2n − 1)λ/4 • fₙ = (2n − 1)√(Y/ρ)/(4L)',
    ],
    [
      'A free rod vibrating longitudinally has displacement antinodes at both ends. The fundamental has a node in the middle. Higher modes contain additional half wavelengths.',
      'අන්වායාමව කම්පනය වන නිදහස් දණ්ඩේ අග දෙකේ විස්ථාපන ප්‍රස්පන්ද ද මූලික කම්පනයේ මැද නිෂ්පන්දයක් ද වේ.',
      'f₁ = √(Y/ρ)/(2L) • fₙ = nf₁',
    ],
    [
      'An air column has a displacement node at a rigid cap and an antinode near an open end. A pipe closed at one end has a quarter wavelength in its fundamental mode.',
      'වායු කඳේ වැසූ අග විස්ථාපන නිෂ්පන්දයකි. විවෘත අග ආසන්නයේ ප්‍රස්පන්දයකි.',
      'L ≈ λ/4 • f₁ ≈ v/(4L)',
    ],
    [
      'In an open pipe both ends are displacement antinodes. The first three resonances fit one, two and three half wavelengths in the effective length.',
      'විවෘත නළයේ දෙකෙළවරම විස්ථාපන ප්‍රස්පන්ද වේ. මුල් අනුනාද තුනට අර්ධ තරංග එකක්, දෙකක් හා තුනක් ගැළපේ.',
      'L + 2e = nλ/2 • fₙ = nv/[2(L + 2e)]',
    ],
    [
      'For a pipe closed at one end the next two resonances after the fundamental are the third and fifth harmonics. The resonance curve shows peaks at these frequencies.',
      'එක් අගක් වැසූ නළයේ මූලිකයට පසු අනුනාද දෙක තුන්වන හා පස්වන ප්‍රසංවාද වේ.',
      'L + e = (2n − 1)λ/4 • f₁ : f₂ : f₃ = 1 : 3 : 5',
    ],
    [
      'The displacement antinode lies slightly beyond an open end. Add one end correction for a stopped pipe and two for a pipe open at both ends.',
      'විස්ථාපන ප්‍රස්පන්දය විවෘත අගට මඳක් පිටතිනි. වැසූ නළයකට එක් අන්ත ශෝධනයක් ද විවෘත නළයකට දෙකක් ද එකතු කරන්න.',
      'Lₛ = L + e • Lₒ = L + 2e',
    ],
    [
      'Plot resonance length against the reciprocal of the tuning fork frequency. For the first resonance in a stopped tube the gradient gives one quarter of the speed and the intercept gives the negative end correction.',
      'සරසුල් සංඛ්‍යාතයේ පරස්පරයට එරෙහිව පළමු අනුනාද දිග අඳින්න. අනුක්‍රමණයෙන් ධ්වනි වේගය ගන්න.',
      'L = (v/4)(1/f) − e',
    ],
    [
      'In a stretched wire the transverse speed increases with tension and decreases with mass per unit length. Replace the latter by the product of density and cross-sectional area.',
      'ඇදූ තන්තුවක තීර්යක් වේගය ආතතිය සමඟ වැඩි වේ. ඒකක දිගෙහි ස්කන්ධය වැඩි කළ විට වේගය අඩු වේ.',
      'v = √(F/μ) • μ = ρπr²',
    ],
    [
      'For a wire carrying a hanging mass use its weight as the tension if pulley friction is negligible. Convert the diameter to metres before calculating the cross-sectional area.',
      'කප්පියේ ඝර්ෂණය නැති විට නිශ්චලව එල්ලූ භාරයේ බර තන්තුවේ ආතතිය ලෙස ගන්න.',
      'F = Mg • μ = ρπd²/4 • v = √[4Mg/(ρπd²)]',
    ],
    [
      'Count loops on the vibrating string to find the wavelength. For constant length, frequency and linear density the required tension falls as the inverse square of the loop count.',
      'තන්තුවේ පුඩු ගණන් කර තරංග ආයාමය සොයන්න. සෑම පුඩුවක්ම අර්ධ තරංග ආයාමයකි.',
      'λ = 2L/n • F = 4μL²f²/n²',
    ],
    [
      'When the suspended load changes, the number of loops can change even with the same vibrator. Equate the two expressions for the driving frequency to find the unknown mass.',
      'එල්ලූ භාරය වෙනස් කිරීමෙන් එකම කම්පකයට වුවද පුඩු ගණන වෙනස් විය හැකිය.',
      'n₁√M₁ = n₂√M₂',
    ],
    [
      'For two sections of different lengths compare their fundamental frequencies using the common tension. Express each linear density in terms of the wire radius and material density.',
      'පොදු ආතතිය යටතේ දිග වෙනස් තන්තු කොටස් දෙකේ මූලික සංඛ්‍යාත සසඳන්න.',
      'f₁/f₂ = (L₂/L₁)√(μ₂/μ₁)',
    ],
    [
      'On either side of a junction the frequency is the same. For the marked lengths of 20 cm and 70 cm, use separate loop counts and wave speeds to calculate the density ratio.',
      'සන්ධිය දෙපස සංඛ්‍යාතය සමානය. සෙන්ටිමීටර 20 හා 70 කොටස්වල පුඩු අනුව තරංග ආයාම ගන්න.',
      '2fL₁/n₁ = √(F/μ₁) • 2fL₂/n₂ = √(F/μ₂)',
    ],
    [
      'Read a displacement graph using its horizontal units. If the axis represents time, measure the period between consecutive maxima. Use the amplitude and period for maximum particle speed.',
      'විස්ථාපන ප්‍රස්තාරයේ තිරස් අක්ෂය කාලය නම් ආවර්ත කාලයත් දුර නම් තරංග ආයාමයත් කියවන්න.',
      'f = 1/T • vₘₐₓ = 2πfA',
    ],
    [
      'A wire with three loops between fixed supports contains three half wavelengths. Use its measured wave speed and mass per unit length to calculate the tension.',
      'ස්ථිර අග දෙක අතර පුඩු තුනකට අර්ධ තරංග ආයාම තුනකි. මනින ලද දිගෙන් ආයාමය සොයන්න.',
      'λ = 2L/3 • F = μv²',
    ],
    [
      'In a vertical wire the tension at any point supports the length of wire below it and any attached load. Wave speed increases towards the upper end.',
      'සිරස් කම්බියේ ඕනෑම තැනක ආතතිය ඊට පහළ කම්බියේ හා සවි කළ භාරයේ බර දරයි.',
      'F(x) = (M + μx)g • v(x) = √[F(x)/μ]',
    ],
    [
      'Compare the vibrating lengths before and after moving the bridge of a sonometer. With the same wire and load the shorter segment has a higher fundamental frequency.',
      'ඒකතන්තුමානයේ සේතුව මාරු කිරීමට පෙර හා පසු දිග සසඳන්න. අනෙක් සාධක නියත විට සංඛ්‍යාතය දිගට ප්‍රතිලෝමව සමානුපාතිකය.',
      'fL = ½√(F/μ)',
    ],
    [
      'Two lengths on opposite sides of the resonance length give equal beat rates with one fork. Assign the higher frequency to the shorter length and solve for the fork frequency.',
      'අනුනාද දිග දෙපස දිග දෙකකට සමාන නුගැසුම් ලැබේ නම් සංඛ්‍යාත වෙනස්කම් සමාන හා විරුද්ධය.',
      '(f + 2)/(f − 2) = 122/120 • f = 242 Hz',
    ],
    [
      'Changing tension changes frequency as its square root. For a stopped pipe draw the first three displacement patterns starting with a node at the closed end.',
      'සංඛ්‍යාතය ආතතියේ වර්ගමූලයට සමානුපාතිකය. වැසූ නළයේ මුල් අනුනාද තුනේ රටා අඳින්න.',
      '√(169/144) = 13/12 • (f + 5)/(f − 5) = 13/12 • f = 125 Hz',
    ],
    [
      'For a tube of length 0.5 m closed at one end, use the odd multiples of the fundamental when end correction is neglected. Compare the results with the modes of an open pipe.',
      'එක් අගක් වැසූ මීටර භාගයේ නළයට අන්ත ශෝධනය නොසලකා මූලික සංඛ්‍යාතයේ ඔත්තේ ගුණාකාර ගන්න.',
      'v = 340 m s⁻¹ • 170 Hz • 510 Hz • 850 Hz',
    ],
    [
      'A shorter closed tube has higher resonance frequencies. For a gas at a different temperature convert the temperature to kelvin before scaling the sound speed.',
      'කෙටි වැසූ නළයට වැඩි අනුනාද සංඛ්‍යාත ලැබේ. උෂ්ණත්වය වෙනස් නම් වායුවේ වේගය නැවත සොයන්න.',
      'L = 0.25 m • v = 340 m s⁻¹ • 340 Hz • 1020 Hz • 1700 Hz',
    ],
    [
      'Calculate sound speed from the tuning fork frequency and the effective length of the resonant air column. Use the square of the speed ratio to determine an unknown absolute temperature.',
      'සරසුල් සංඛ්‍යාතය හා අනුනාද වායු කඳේ සඵල දිග යොදා ධ්වනි වේගය සොයන්න.',
      'v = 4f(L + e) • T₂ = T₁(v₂/v₁)²',
    ],
    [
      'Two successive resonances occur when the air column increases from 17 cm to 52 cm. Subtracting eliminates the end correction. Use the first length to find that correction.',
      'සෙන්ටිමීටර 17 හා 52 අනුයාත අනුනාද දිග අඩු කළ විට අන්ත ශෝධනය ඉවත් වේ. වෙනස අර්ධ තරංග ආයාමයයි.',
      'λ = 2(52 − 17) cm = 70 cm • e = 17.5 − 17 = 0.5 cm',
    ],
    [
      'With a single pipe and two different driving frequencies, equate the two expressions for the speed of sound. The mode number determines the odd multiple in each expression.',
      'එකම නළයේ ගාමක සංඛ්‍යාත දෙකට අදාළ සඵල දිග ප්‍රකාශන සමාන කරන්න.',
      'v = 4f₁(L + e) = 4f₂(L + e)/3',
    ],
    [
      'As the water level changes, identify which air column gives the lower resonance. For a closed pipe the longer air column gives the lower fundamental frequency.',
      'ජල මට්ටම වෙනස් කරන විට දිගු වායු කඳට අඩු මූලික සංඛ්‍යාතයක් ලැබේ.',
      'f₁/f₂ = (L₂ + e)/(L₁ + e)',
    ],
    [
      'Use the separation of two neighbouring resonance lengths to calculate the speed. When water rises at uniform speed, convert the time interval between loud sounds to a change in length.',
      'යාබද අනුනාද දිග දෙකේ වෙනසෙන් වේගය ගන්න. ජලය ඉහළ යන විට වායු කඳ කෙටි වේ.',
      'ΔL = uΔt • v = 2fΔL',
    ],
    [
      'For a given pipe compare the mode patterns before and after changing the end condition. Opening a closed end changes a displacement node into an antinode.',
      'නළයේ අග විවෘත කිරීමට පෙර හා පසු කම්පන රටා සසඳන්න. අග නිෂ්පන්දය ප්‍රස්පන්දයක් බවට පත් වේ.',
      'fₒ = v/[2(L + 2e)] • fₛ = v/[4(L + e)]',
    ],
    [
      'The Doppler effect is the change in frequency detected when a source and an observer move relative to the medium. Circles centred on successive emission positions show how spacing changes.',
      'ප්‍රභවය හා නිරීක්ෂකයාගේ සාපේක්ෂ චලිතය නිසා අනාවරණය වන සංඛ්‍යාතය වෙනස් වීම ඩොප්ලර් ආචරණයයි.',
    ],
    [
      'During one period a moving source advances while the previous front expands. Compare the spacing of wavefronts ahead of the source with the greater spacing behind it.',
      'ආවර්තයක් තුළ ප්‍රභවය ඉදිරියට යද්දී කලින් පෙරමුණ පැතිරේ. ඉදිරිපස පරතරය අඩු වී පසුපස වැඩි වේ.',
      'Δx = uₛT • λ₊ = (v − uₛ)T • λ₋ = (v + uₛ)T',
    ],
    [
      'A stationary listener receives more fronts per second when the source approaches. For recession the fronts are farther apart and the detected frequency falls.',
      'ප්‍රභවය ළඟා වෙද්දී නිශ්චල ශ්‍රාවකයාට තත්පරයට වැඩි පෙරමුණු ගණනක් ද ඈත් වෙද්දී අඩු ගණනක් ද ලැබේ.',
      'fₐ = fv/(v − uₛ) • fᵣ = fv/(v + uₛ)',
    ],
    [
      'A moving listener encounters fronts at a different rate even though the wavelength from a fixed source is unchanged. Use the closing speed of the listener and the sound.',
      'ප්‍රභවය නිශ්චල නම් තරංග ආයාමය නොවෙනස්ය. ශ්‍රාවකයා ගමන් කරන විට පෙරමුණු හමුවන සීඝ්‍රතාව වෙනස් වේ.',
      'λ = v/f • f′ = f(v ± uₒ)/v',
    ],
    [
      'For simultaneous motion select the observer sign in the numerator and the source sign in the denominator. Approach raises the frequency for either motion.',
      'දෙදෙනාම චලනය වන විට නිරීක්ෂකයාගේ වේගය ලවයටත් ප්‍රභවයේ වේගය හරයටත් නිසි ලකුණින් යොදන්න.',
      'f′ = f(v + uₒ)/(v − uₛ) • f′ = f(v − uₒ)/(v + uₛ)',
    ],
    [
      'At the speed of sound the forward wavefronts meet at the source. A supersonic source moves ahead of its earlier wavefronts and produces a conical shock wave.',
      'ධ්වනි වේගයේදී ඉදිරි පෙරමුණු ප්‍රභවය අසල හමුවේ. අතිධ්වනි වේගයකදී ප්‍රභවය ඒවා පසු කරයි.',
      'M = uₛ/v • M > 1',
    ],
    [
      'Draw a tangent from the current source position to a previous spherical wavefront. The radius and the source displacement form a right triangle that determines the half angle of the cone.',
      'වත්මන් ප්‍රභව පිහිටීමෙන් පෙර ගෝලාකාර පෙරමුණට ස්පර්ශකයක් අඳින්න. ස්පර්ශකයට අරය ලම්බය.',
      'sin θ = vt/(uₛt) = 1/M',
    ],
    [
      'A source emitting 400 Hz moves at 10 metres per second. Calculate the frequencies heard before and after it passes the stationary listener.',
      'හර්ට්ස් 400 ප්‍රභවය තත්පරයට මීටර 10කින් ළඟා වන විට හා ඈත් වන විට ඇසෙන සංඛ්‍යාත ගන්න.',
      '400 × 340/330 ≈ 412.1 Hz • 400 × 340/350 ≈ 388.6 Hz',
    ],
    [
      'When two sounds are heard together, apply the Doppler shift to each source separately. The beat rate is the magnitude of the difference between the received frequencies.',
      'ප්‍රභව දෙකට වෙන වෙනම ඩොප්ලර් ආචරණය යොදා ඇසෙන සංඛ්‍යාතවල වෙනසින් නුගැසුම් සොයන්න.',
      'fᵦ = abs(f₁′ − f₂′)',
    ],
    [
      'For a source passing at a distance from the listener, resolve the velocity along the line joining them. At the closest position the radial component is zero.',
      'ශ්‍රාවකයාට දුරින් පසු කරන ප්‍රභවයේ ප්‍රවේගය දෙදෙනා යා කරන රේඛාව දිගේ විභේදනය කරන්න.',
      'uᵣ = u cos θ • f′ = fv/(v − u cos θ)',
    ],
    [
      'Compare frequency against time for a source passing directly through the observation point and one passing to the side. With a sideways separation the transition between the limiting frequencies is smooth.',
      'නිරීක්ෂකයා හරහා කෙළින්ම යන හා දුරින් පසු කරන ප්‍රභවවල සංඛ්‍යාත කාල ප්‍රස්තාර සසඳන්න.',
      'fₐ − fᵣ = 2fvu/(v² − u²)',
    ],
    [
      'For uniform circular motion the greatest shifts occur when the velocity points directly towards or away from the listener. Read the repetition time from the frequency graph.',
      'වෘත්ත චලිතයේ උපරිම සංඛ්‍යාත මාරුව ප්‍රවේගය සෘජුවම ශ්‍රාවකයා වෙත හෝ ඉන් ඉවතට ඇති විටය.',
      'u = 2πr/T • 600 × 340/320 = 637.5 Hz • 600 × 340/360 ≈ 566.7 Hz',
    ],
    [
      'For a moving detector on a circular path, use the component of its velocity towards the fixed source. A reflected wave can reach the detector with a different frequency from the direct sound.',
      'වෘත්ත මාර්ගයක චලනය වන අනාවරකයේ ප්‍රවේගයෙන් ස්ථිර ප්‍රභවය දෙසට ඇති සංරචකය ගන්න.',
      'f′ = f(1 + uᵣ/v)',
    ],
    [
      'A moving reflector first receives the incident sound as an observer and then acts as a moving source. Combine both shifts to obtain the frequency of the returning echo.',
      'චල පරාවර්තකය මුලින් ශ්‍රාවකයෙකු ලෙසත් පසුව චල ප්‍රභවයක් ලෙසත් සලකා ඩොප්ලර් ආචරණය දෙවරක් යොදන්න.',
      'fₑ = f(v + u)/(v − u) • fᵦ = 2fu/(v − u)',
    ],
    [
      'For light from a slowly moving source, estimate radial speed from the fractional wavelength change. A shift towards longer wavelengths indicates recession.',
      'සෙමින් චලනය වන ආලෝක ප්‍රභවයක තරංග ආයාමයේ භාගික වෙනසින් දෘෂ්ටි රේඛාව දිගේ වේගය ගන්න.',
      'Δλ/λ₀ ≈ uᵣ/c • c = 3 × 10⁸ m s⁻¹',
    ],
    [
      'Opposite edges of a rotating star may approach and recede at the same time. Estimate the two limiting observed wavelengths from the rotational speed projected along the line of sight.',
      'භ්‍රමණ තරුවේ එක් දාරයක් ළඟා වන අතර අනෙක ඈත් වේ. වර්ණාවලි රේඛාවේ අන්ත ආයාම සොයන්න.',
      'λₘₐₓ ≈ λ₀(1 + u/c) • λₘᵢₙ ≈ λ₀(1 − u/c)',
    ],
    [
      'The difference between the extreme wavelengths is twice the shift on one side for slow rotation. The sound traces below illustrate how the number of cycles in a given interval determines pitch.',
      'මන්ද භ්‍රමණයේදී අන්ත තරංග ආයාම අතර වෙනස එක් දාරයක මාරුව මෙන් දෙගුණයකි.',
      'u ≈ c(λₘₐₓ − λₘᵢₙ)/(2λ₀)',
    ],
    [
      'Sounds of the same pitch and loudness can have different qualities. Compare the wave shapes over equal time intervals. The repeating period can be the same even when the shapes differ.',
      'එකම තාරතාව හා හඬ සැර ඇති ශබ්දවල ගුණය වෙනස් විය හැකිය. එකම කාලය තුළ තරංග හැඩ සසඳන්න.',
    ],
    [
      'Add a second harmonic to a fundamental and compare the shape with a pure sine wave. A frequency spectrum represents the separate components by vertical lines whose heights indicate amplitude.',
      'මූලික තරංගයට දෙවන ප්‍රසංවාදය එකතු කර පිරිසිදු සයිනාකාර තරංගයේ හැඩය හා සසඳන්න.',
      'y = A sin ωt + B sin 2ωt',
    ],
    [
      'A larger amplitude gives greater intensity for the same medium and frequency. Loudness also depends on the sensitivity of the listener to the frequency of the sound.',
      'එකම මාධ්‍යය හා සංඛ්‍යාතය සඳහා වැඩි විස්තාරයෙන් වැඩි තීව්‍රතාවක් ලැබේ. හඬ සැර ශ්‍රවණ සංවේදීතාව මතත් රඳා පවතී.',
      'I ∝ A²',
    ],
    [
      'Sound intensity is the energy crossing unit area normal to propagation in unit time. For an isotropic point source distribute its power over a spherical surface.',
      'ධ්වනි තීව්‍රතාව යනු ප්‍රචාරණයට ලම්බ ඒකක වර්ගඵලයක් හරහා ඒකක කාලයකදී යන ශක්තියයි.',
      'I = E/(At) = P/(4πr²) • I ∝ 1/r²',
    ],
    [
      'Decibels express a logarithmic ratio to a reference intensity. A tenfold increase adds 10 decibels and a thousandfold increase adds 30 decibels.',
      'ඩෙසිබෙල් අගය යොමු තීව්‍රතාවට සාපේක්ෂ ලඝුගණක මිනුමකි. තීව්‍රතාව දසගුණ වූ විට ඩෙසිබෙල් දහයක් වැඩි වේ.',
      'β = 10 log₁₀(I/I₀) dB • I₀ = 10⁻¹² W m⁻² • 1 W m⁻² ⇒ 120 dB',
    ],
    [
      'The hearing threshold varies with frequency. A sound between the lower threshold curve and the upper pain threshold can be heard. The ear is most sensitive near the minimum of the lower curve.',
      'ශ්‍රවණ සීමාව සංඛ්‍යාතය සමඟ වෙනස් වේ. ශ්‍රවණ දේහලිය හා වේදනා සීමාව අතර ශබ්ද ඇසිය හැකිය.',
    ],
    [
      'Estimate the lowest resonance of an ear canal by treating it as a pipe closed at the eardrum. In the intensity example take the antilogarithm to recover intensity from its level.',
      'කර්ණ නාලය කන් බෙරය අසල වැසූ නළයක් ලෙස ගෙන අඩුම අනුනාද සංඛ්‍යාතය ඇස්තමේන්තු කරන්න.',
      'f ≈ v/(4L) • I = I₀ × 10^(β/10)',
    ],
    [
      'Independent identical sources contribute equal intensities. Multiplying their number by two increases the level by about three decibels. A change of distance also changes the intensity.',
      'සමාන ස්වාධීන ප්‍රභවවල තීව්‍රතා එකතු වේ. ප්‍රභව ගණන දෙගුණ කිරීමෙන් මට්ටම ඩෙසිබෙල් තුනකින් පමණ වැඩේ.',
      'βₙ = β₁ + 10 log₁₀N • Δβ = 20 log₁₀(r₁/r₂)',
    ],
    [
      'For sources of different sound levels convert each level to intensity before adding. Use the total intensity and the radius of the sphere to find the emitted sound power.',
      'වෙනස් ධ්වනි මට්ටම් තීව්‍රතාවලට හරවා එකතු කර එකතුව නැවත ඩෙසිබෙල්වලට හරවන්න.',
      'I = I₁ + I₂ • P = 4πr²I',
    ],
    [
      'An electromagnetic wave has perpendicular electric and magnetic fields, both transverse to propagation. Arrange the radio, microwave, infrared, visible, ultraviolet, X-ray and gamma regions in increasing frequency.',
      'විද්‍යුත් චුම්බක තරංගයක විද්‍යුත් හා චුම්බක ක්ෂේත්‍ර එකිනෙකටත් ප්‍රචාරණ දිශාවටත් ලම්බය.',
      'c = fλ',
    ],
    [
      'A transverse wave can vibrate in different planes. Passing it through a polarising filter selects one direction of vibration perpendicular to its direction of travel.',
      'තීර්යක් තරංග විවිධ තලවල කම්පනය වේ. ධ්‍රැවණ පෙරණයෙන් එක් දිශාවක කම්පන සංරචකය තෝරා ගනී.',
    ],
    [
      'Rotate a second polarising filter relative to the first. Parallel transmission axes give maximum light and crossed axes extinguish ideal plane polarised light.',
      'දෙවන ධ්‍රැවණ පෙරණය හරවන්න. අක්ෂ සමාන්තර විට සම්ප්‍රේෂණය උපරිමය. ලම්බ විට පරිපූර්ණ පෙරණවලින් ආලෝකය නොයයි.',
      'I = I₀ cos²θ',
    ],
    [
      'The refractive index compares the speed of light in vacuum with its speed in a material. Use metres per second for both speeds to obtain a dimensionless ratio.',
      'රික්තයේ ආලෝක වේගය ද්‍රව්‍යයේ වේගයෙන් බෙදා වර්තනාංකය ගන්න.',
      'n = c/v • c ≈ 3 × 10⁸ m s⁻¹',
    ],
    [
      'Trace a narrow light beam with rays. Parallel rays have a constant separation, a divergent beam spreads from a point and a convergent beam approaches a focus.',
      'පටු ආලෝක කදම්බය කිරණවලින් දක්වන්න. සමාන්තර කිරණ පරතරය නියතය. අපසාරී කිරණ පරතරය වැඩේ.',
    ],
    [
      'At a boundary the frequency remains fixed. Entering a medium where light travels more slowly reduces its wavelength and bends an oblique ray towards the normal.',
      'මාධ්‍ය මායිමේ සංඛ්‍යාතය නියතය. වේගය අඩු මාධ්‍යයට යන විට තරංග ආයාමය අඩු වේ.',
      'n₂/n₁ = v₁/v₂ = λ₁/λ₂',
    ],
    [
      'An absolute refractive index uses vacuum as reference. For the relative index from one material to another divide the absolute index of the second material by that of the first.',
      'නිරපේක්ෂ වර්තනාංකයට රික්තය යොදා ගනී. දෙවන මාධ්‍යයේ අගය පළමුවැන්නේ අගයෙන් බෙදා සාපේක්ෂ වර්තනාංකය ගන්න.',
      'n₂₁ = n₂/n₁ • n₁₂ = n₁/n₂',
    ],
    [
      'Measure both angles from the normal to the surface at the point of incidence. Reversing the ray interchanges the two angles and inverts the relative refractive index.',
      'කෝණ දෙකම ආපතන ලක්ෂ්‍යයේ අභිලම්බයෙන් මනින්න. කිරණ දිශාව මාරු කළ විට මාර්ගය ආපසු අනුගමනය කරයි.',
      'sin i/sin r = n₂₁ • n₁₂n₂₁ = 1',
    ],
    [
      'The angle of deviation is the angle between the original direction and the refracted direction. In ordinary glass violet light deviates more than red light because its refractive index is larger.',
      'මුල් දිශාව හා වර්තනය වූ දිශාව අතර කෝණය අපගමන කෝණයයි.',
      'δ = abs(i − r)',
    ],
    [
      'A ray entering a denser optical medium bends towards the normal. Draw the reverse path from the denser medium and compare the separation of colours in the emergent beam.',
      'ප්‍රකාශ ඝනත්වය වැඩි මාධ්‍යයකට යන කිරණ අභිලම්බය දෙසට නැමේ. ආපසු මාර්ගයත් අඳින්න.',
    ],
    [
      'Across several parallel boundaries the refracted angle at one boundary becomes the incident angle at the next. The products of index and sine of angle are equal in all the layers.',
      'සමාන්තර මායිම් කිහිපයක එක් මායිමක වර්තන කෝණය ඊළඟ මායිමේ ආපතන කෝණය වේ.',
      'n₁ sin θ₁ = n₂ sin θ₂ = n₃ sin θ₃',
    ],
    [
      'Increase incidence from the optically denser side until the refracted ray grazes the surface. The incident angle at that point is the critical angle.',
      'ඝන මාධ්‍යයේ සිට ආපතන කෝණය වැඩි කර වර්තන කිරණය පෘෂ්ඨය දිගේ යන විට අවධි කෝණය ගන්න.',
      'n₁ sin C = n₂ sin 90° • sin C = n₂/n₁',
    ],
    [
      'For a parallel glass slab surrounded by the same medium on both sides, trace the ray using normals at both faces. The emergent ray is parallel to the incident ray but displaced sideways.',
      'දෙපස එකම මාධ්‍යය ඇති සමාන්තර වීදුරු තහඩුවකින් නිර්ගත කිරණය මුල් කිරණයට සමාන්තරව පසෙකට මාරු වේ.',
      'd = t sin(i − r)/cos r',
    ],
    [
      'The relative index can be expressed using speeds, wavelengths or absolute indices. For a fixed frequency the product of index and wavelength is the vacuum wavelength.',
      'සාපේක්ෂ වර්තනාංකය වේග, තරංග ආයාම හෝ නිරපේක්ෂ වර්තනාංකවල අනුපාතවලින් දක්වන්න.',
      'n₂₁ = v₁/v₂ = λ₁/λ₂ • nλ = λ₀',
    ],
    [
      'Calculate the refracted angle and deviation for incidence at 60 degrees from air into glass, then for incidence at 40 degrees from water into air.',
      'වාතයෙන් වීදුරුවට අංශක 60කින් වැටෙන කිරණයට වර්තන කෝණය සොයා කෝණ වෙනසින් අපගමනය ගන්න.',
      'sin r = sin 60°/1.50 ⇒ r ≈ 35.26°, δ ≈ 24.74° • sin r = (4/3) sin 40° ⇒ r ≈ 58.99°, δ ≈ 18.99°',
    ],
    [
      'For refraction between two transparent liquids or a liquid and glass, first calculate their relative index. Check the direction of bending before evaluating the inverse sine.',
      'ද්‍රව දෙකක් හෝ ද්‍රවයක් හා වීදුරු අතර වර්තනයට මුලින් සාපේක්ෂ වර්තනාංකය සොයන්න.',
      'r = sin⁻¹[(n₁/n₂) sin i]',
    ],
    [
      'For a ray passing through a transparent sphere the radius at each point of contact is the local normal. The two internal radii form an isosceles triangle and give equal internal angles.',
      'විනිවිද පෙනෙන ගෝලයක එක් එක් ආපතන ලක්ෂ්‍යයට ඇඳි අරය එතැන අභිලම්බයයි.',
      'δ = 2(i − r)',
    ],
    [
      'A ray entering a sphere can also reflect internally before leaving. Mark equal angles at the reflection point and use the critical angle to test whether the reflection is total.',
      'ගෝලය තුළ පරාවර්තනය වී පිටවන කිරණයට පරාවර්තන ලක්ෂ්‍යයේ අරය දෙපස සමාන කෝණ ලකුණු කරන්න.',
      'sin C = nₒᵤₜ/nᵢₙ',
    ],
    [
      'For a ray reflected inside a block calculate the angle through which its direction turns. At grazing refraction use the critical angle as the angle of incidence.',
      'කුට්ටියක් තුළ පරාවර්තනය වන කිරණයේ දිශාව හැරෙන කෝණය ආපතන කෝණයෙන් සොයන්න.',
      'δ = 180° − 2i • δ(C) = 180° − 2C',
    ],
    [
      'Sketch the refracted angle against the incident angle as light travels from glass to air. The curve reaches 90 degrees at the critical angle. Beyond this point there is no transmitted ray in air.',
      'වීදුරුවෙන් වාතයට යන ආලෝකයේ වර්තන කෝණය ආපතන කෝණයට එරෙහිව අඳින්න. අවධි කෝණයේදී එය අංශක 90කි.',
      'C = sin⁻¹(1/1.5) ≈ 41.8°',
    ],
    [
      'Compare the rays for incidence below, at and above the critical angle. Above the critical angle the reflected ray stays in the optically denser medium and its angle equals the incident angle.',
      'ඝන මාධ්‍යයේ සිට ආපතන කෝණය අවධි කෝණය ඉක්මවූ විට පූර්ණ අභ්‍යන්තර පරාවර්තනය සිදුවේ.',
      'i < C • i = C • i > C',
    ],
    [
      'A deviation graph has a refraction branch up to the critical angle and a reflection branch above it. Use the angle to the normal at each face of the rectangular block.',
      'අපගමන ප්‍රස්තාරයේ අවධි කෝණය තෙක් වර්තන ශාඛාවත් ඉන් ඉහළ පරාවර්තන ශාඛාවත් අඳින්න.',
      'δᵣ = r − i • δₘ = 180° − 2i',
    ],
    [
      'When the outside medium changes from air to water the critical angle in glass increases. A ray striking the face at 45 degrees can therefore emerge when the face is immersed.',
      'වීදුරුව වටා වාතය වෙනුවට ජලය යෙදූ විට අවධි කෝණය වැඩි වේ. කලින් පරාවර්තනය වූ කිරණයක් දැන් පිටවිය හැකිය.',
      'sin C₁ = 1/1.50 • sin C₂ = 1.33/1.50 • C₁ < 45° < C₂',
    ],
    [
      'For a ray travelling between inclined surfaces mark a separate normal at each point. Use the inclination of the second surface to find the largest entry angle that still allows total internal reflection.',
      'ආනත පෘෂ්ඨ අතර යන කිරණයට එක් එක් ලක්ෂ්‍යයේ වෙනම අභිලම්බ ඇඳ අභ්‍යන්තර කෝණ සම්බන්ධ කරන්න.',
    ],
    [
      'At a spherical boundary the normal is radial. Trace the chord between successive reflections and relate its equal end angles to the central angle subtended by the chord.',
      'ගෝලාකාර මායිමක අභිලම්බය අරය දිගේය. අනුයාත පරාවර්තන ලක්ෂ්‍ය අතර ජ්‍යාව අඳින්න.',
      'θ = 180° − 2i',
    ],
    [
      'At an edge between two liquids apply the critical angle condition using their relative refractive index. A change in the liquid outside a block can cause a previously reflected ray to escape.',
      'ද්‍රව දෙකක මායිමේ පූර්ණ අභ්‍යන්තර පරාවර්තනය පරීක්ෂා කිරීමට සාපේක්ෂ වර්තනාංකයෙන් අවධි කෝණය සොයන්න.',
      'n₁ sin C = n₂',
    ],
    [
      'In a rectangular tank draw the limiting ray from the bottom to the upper surface. Use the height of the liquid and the angle to the vertical to find the horizontal distance covered.',
      'සෘජුකෝණාස්‍ර ටැංකියේ පතුලේ සිට ඉහළ පෘෂ්ඨයට සීමා කිරණය ඇඳ උස හා තිරස් දුරෙන් කෝණය ගන්න.',
      'x = h tan i • xₘₐₓ = h tan C',
    ],
    [
      'Light entering the end of a rectangular guide refracts towards the horizontal axis. The angle of incidence on a long side is complementary to the angle inside the entrance face.',
      'ආලෝක මාර්ගෝපදේශකයේ අගින් ඇතුළු වන කිරණය තිරස් අක්ෂය දෙසට නැමේ. පැති බිත්තියේ ආපතන කෝණය සොයන්න.',
      'i₂ = 90° − r₁ • i₂ > C',
    ],
    [
      'At the limiting entrance angle a ray just reaches the critical angle at the side. Combine refraction at entry with this condition to calculate the largest accepted angle.',
      'සීමා ප්‍රවේශ කෝණයේදී පැති පෘෂ්ඨයේ ආපතනය අවධි කෝණයට සමානය. පිවිසුමේ වර්තනයත් යොදන්න.',
      'n₀ sin θₘₐₓ = n₁ cos C = √(n₁² − n₂²)',
    ],
    [
      'A point source under water illuminates a circular area on the surface through which light can escape. Rays reaching the surface outside this circle return to the water.',
      'ජලය යට ලක්ෂ්‍ය ප්‍රභවයක ආලෝකය පිටවිය හැකි මතුපිට පෙදෙස වෘත්තයකි.',
      'R = h tan C • A = πh² tan² C',
    ],
    [
      'Join the submerged point source to the edge of the escape circle. Express the tangent of the critical angle in terms of refractive index to obtain the radius for a given depth.',
      'ප්‍රභවය හා වෘත්ත දාරය යා කරන්න. අවධි කෝණයේ ටැන්ජනය වෘත්ත අරය හා ගැඹුර අතර අනුපාතයයි.',
      'sin C = 1/n • R = h/√(n² − 1)',
    ],
    [
      'For a small bundle of rays from below a flat surface extend the emerging rays backwards. Their intersection gives the apparent position seen by an observer above the surface.',
      'තල පෘෂ්ඨයකින් නිර්ගත සමීප කිරණ පසුපසට දිගු කළ විට හමුවන තැන අතාත්වික ප්‍රතිබිම්බය පෙනේ.',
    ],
    [
      'A point below the water appears closer to the surface when viewed from air. An observer below water sees an object in air farther from the surface. Draw the normal ray as a reference.',
      'වාතයේ සිට බලන විට ජලය යට ලක්ෂ්‍යයක් මතුපිටට ආසන්නව පෙනේ. ජලයේ සිට බලන විට වාතයේ වස්තුව ඈතින් පෙනේ.',
    ],
    [
      'For near normal viewing replace the sines of the small angles by their tangents. The ratio of real to apparent depth then equals the relative refractive index.',
      'අභිලම්බයට ආසන්නව බැලීමේදී කුඩා කෝණවල සයින වෙනුවට ටැන්ජන යොදා සැබෑ හා දෘශ්‍ය ගැඹුර සම්බන්ධ කරන්න.',
      'h/h′ ≈ n₁/n₂ • h′ ≈ h n₂/n₁',
    ],
    [
      'Through a plane glass slab the apparent upward shift is the actual thickness minus the apparent thickness. The more oblique rays in the sketch illustrate why the small angle approximation is needed.',
      'වීදුරු තහඩුවේ සැබෑ ඝනකමින් දෘශ්‍ය ඝනකම අඩු කර පෙනෙන ඉහළ විස්ථාපනය ගන්න.',
      'Δh ≈ t − t/n = t(1 − 1/n)',
    ],
    [
      'For several horizontal transparent layers add the apparent thickness of each layer as viewed from air. The total shift is the sum of the shifts of the individual layers.',
      'තිරස් විනිවිද පෙනෙන ස්තර කිහිපයක එක් එක් ස්තරයේ දෘශ්‍ය ඝනකම් එකතු කරන්න.',
      'h′ ≈ t₁/n₁ + t₂/n₂ + t₃/n₃ • Δh ≈ Σtᵢ(1 − 1/nᵢ)',
    ],
    [
      'For a container partly filled with liquid distinguish the empty height above the surface from the depth of the submerged object. Only the liquid part of the path contributes to the apparent rise.',
      'අර්ධව පිරවූ භාජනයේ ද්‍රවයට ඉහළ හිස් උස හා ද්‍රවයේ දෘශ්‍ය ගැඹුර වෙන වෙනම ගන්න.',
      'H′ = H − h + h/n',
    ],
    [
      'When viewed from opposite sides of a transparent block, a mark inside appears at different depths. Add the two apparent depths and compare their sum with the thickness of the block.',
      'විනිවිද පෙනෙන කුට්ටියේ ඇතුළත ලකුණක් දෙපසින් බැලූ විට පෙනෙන ගැඹුරු එකතු කර දෘශ්‍ය ඝනකම ගන්න.',
      'd₁′ + d₂′ ≈ t/n',
    ],
    [
      'For a rod partly immersed at an angle the apparent vertical component is reduced while the horizontal component stays the same. Measure the inclinations from the horizontal.',
      'ආනත දණ්ඩක ගිලුණු කොටසේ සිරස් සංරචකය අඩුවී තිරස් සංරචකය නොවෙනස් වන නිසා දණ්ඩ නැමී පෙනේ.',
      'tan θ′ ≈ tan θ/n • h = 12 cm, n = 4/3 ⇒ h′ ≈ 9 cm',
    ],
    [
      'Draw the two normals of a triangular prism and extend the original incident ray. Add the changes of direction at entry and exit to obtain the total deviation.',
      'ත්‍රිකෝණ ප්‍රිස්මයේ අභිලම්බ දෙක ඇඳ ආපතන කිරණය දිගු කරන්න. මුහුණත් දෙකේ අපගමන එකතු කරන්න.',
      'A = r₁ + r₂ • δ = (i − r₁) + (e − r₂) = i + e − A',
    ],
    [
      'If the prism angle exceeds twice the critical angle, a ray entering one refracting face cannot emerge directly through the other. Check the incidence at the second face against the critical angle.',
      'ප්‍රිස්ම කෝණය අවධි කෝණය මෙන් දෙගුණයට වැඩි නම් එක් මුහුණතකින් ඇතුළු වූ කිරණයට අනෙකෙන් සෘජුව පිටවිය නොහැකිය.',
      'A > 2C • r₁ ≤ C ⇒ r₂ > C',
    ],
    [
      'For a prism angle between one and two critical angles an incident ray may emerge or reflect internally. Grazing emergence gives the limiting angle of entry.',
      'ප්‍රිස්ම කෝණය අවධි කෝණය හා එහි දෙගුණය අතර නම් ආපතනය අනුව නිර්ගමනය හෝ අභ්‍යන්තර පරාවර්තනය සිදුවේ.',
      'C < A < 2C • r₂ = C • sin iₘᵢₙ = n sin(A − C)',
    ],
    [
      'Follow the emerging ray as the prism is rotated. Its direction reaches a turning point at minimum deviation. Different colours have different turning points because their refractive indices differ.',
      'ප්‍රිස්මය හරවන විට නිර්ගත කිරණය ගමන් කරන දිශාව ආපසු හැරෙන තැන අවම අපගමනය ලැබේ.',
    ],
    [
      'The deviation curve has a minimum where the path is symmetric. The angles of entry and emergence are equal and the internal angles are each half the prism angle.',
      'අවම අපගමනයේදී කිරණ මාර්ගය සමමිතිකය. ආපතන හා නිර්ගමන කෝණ සමානය.',
      'i = e • r₁ = r₂ = A/2 • n = sin[(A + δₘ)/2]/sin(A/2)',
    ],
    [
      'When the prism angle equals the critical angle, a normally incident ray reaches the second face at the critical angle. Sketch the reciprocal path for grazing incidence.',
      'ප්‍රිස්ම කෝණය අවධි කෝණයට සමාන විට පළමු මුහුණට ලම්බව එන කිරණය දෙවන මුහුණ දිගේ නිර්ගත වේ.',
      'A = C • i = 0° ⇒ e = 90°',
    ],
    [
      'For a small prism angle compare rays on either side of the symmetric path. In the thin prism approximation the deviation depends mainly on refractive index and prism angle.',
      'කුඩා ප්‍රිස්ම කෝණයක සමමිතික මාර්ගය දෙපස කිරණ සසඳා තුනී ප්‍රිස්ම ආසන්නය යොදන්න.',
      'δ ≈ (n − 1)A • δᵥ − δᵣ ≈ (nᵥ − nᵣ)A',
    ],
    [
      'A right angled isosceles prism can turn a beam through 90 degrees by a single internal reflection or through 180 degrees by two reflections. Trace the order of the rays leaving the prism.',
      'සෘජුකෝණී සමද්විපාද ප්‍රිස්මයක එක් අභ්‍යන්තර පරාවර්තනයකින් කදම්බයක් අංශක 90කින් හැරවිය හැකිය.',
      'i = 45° • C < 45°',
    ],
    [
      'Compare the path of a horizontal beam through differently oriented prisms. At a face perpendicular to the incident beam there is no bending. Test each inclined face for total internal reflection.',
      'විවිධ අතට තැබූ ප්‍රිස්මවල තිරස් කදම්බය අනුගමනය කරන්න. ලම්බව වදින මුහුණකදී දිශාව නොවෙනස්ය.',
    ],
    [
      'For a prism of known angle and index, first calculate the angle inside the first face. Subtract it from the prism angle before using refraction at the second face.',
      'පළමු මුහුණේ වර්තන කෝණය සොයා ප්‍රිස්ම කෝණයෙන් එය අඩු කර දෙවන මුහුණේ ආපතන කෝණය ගන්න.',
      'r₁ = sin⁻¹(sin i/n) • r₂ = A − r₁ • e = sin⁻¹(n sin r₂)',
    ],
    [
      'In the limiting path at the second face the emergent ray runs along that face. For normal incidence on the first face this is possible when the prism angle is exactly the critical angle.',
      'දෙවන මුහුණේ සීමා මාර්ගයේ නිර්ගත කිරණය මුහුණ දිගේ යයි. එහි ආපතනය අවධි කෝණය වේ.',
      'r₁ = 0 • r₂ = A • A = C ⇒ e = 90°',
    ],
    [
      'For a 60 degree prism at minimum deviation, use an internal angle of 30 degrees. In a separate oblique path compare the two internal angles before assuming symmetry.',
      'අංශක 60 ප්‍රිස්මයක අවම අපගමනයේ අභ්‍යන්තර කෝණ දෙක අංශක 30 බැගිනි.',
      'sin i = n sin 30° = n/2 • δₘ = 2 sin⁻¹(n/2) − 60°',
    ],
    [
      'If the deviation and one external angle are given, find the other external angle from the prism geometry. Compare its sine with the sine of the corresponding internal angle to test the calculated index.',
      'අපගමනය හා එක් බාහිර කෝණයක් දී ඇති විට ප්‍රිස්මයේ අපගමන සම්බන්ධයෙන් අනෙක් බාහිර කෝණය ගන්න.',
      'e = A + δ − i • n = sin e/sin r₂',
    ],
    [
      'For two colours passing through the same prism use the refractive index for each colour separately. Angular dispersion is the difference between their deviations. Keep all angles in the same units.',
      'එකම ප්‍රිස්මය තුළ වර්ණ දෙකට වෙන වෙනම වර්තනාංක යොදා අපගමන අතර වෙනස සොයන්න.',
      'Δδ = δᵥ − δᵣ • Δδ ≈ (nᵥ − nᵣ)A',
    ],
    [
      'Classify the six lens profiles by their surface shapes and centre thickness. A convex lens in air is thicker at the centre and a concave lens is thinner there. Mark the principal axis and optical centre.',
      'පෘෂ්ඨ හැඩය හා මැද ඝනකම අනුව කාච හැඩ හය වර්ග කරන්න. වාතයේ උත්තල වීදුරු කාචය අභිසාරීය.',
    ],
    [
      'Treat a curved lens surface as many small inclined surfaces. Rays bend at entry and at exit. The curvature of each face and the relative refractive index determine the power of a thin lens.',
      'වක්‍ර කාච පෘෂ්ඨය කුඩා ආනත තල රැසක් ලෙස සලකන්න. කිරණ ඇතුළු වන හා පිටවන දෙතැනම වර්තනය වේ.',
      '1/f = (nₗ/nₘ − 1)(1/R₁ − 1/R₂)',
    ],
    [
      'The upper and lower parts of a converging lens act like prisms with their bases towards the axis. A diverging lens bends parallel rays outwards. Extend those rays backwards to locate the virtual focus.',
      'අභිසාරී කාචයේ ඉහළ හා පහළ කොටස් ප්‍රධාන අක්ෂය දෙසට පාද පිහිටි ප්‍රිස්ම මෙන් ක්‍රියා කරයි.',
    ],
    [
      'A ray through the optical centre of a thin lens continues almost undeviated. A ray parallel to the principal axis passes through the far focus of a converging lens or appears to come from the near focus of a diverging lens.',
      'තුනී කාචයක ප්‍රකාශ කේන්ද්‍රය හරහා යන කිරණය ආසන්නව නොහැරී යයි. අක්ෂයට සමාන්තර කිරණයට නාභිය යොදන්න.',
      'P = 1/f',
    ],
    [
      'An oblique parallel bundle forms a point away from the principal axis in the focal plane. Draw a line through the optical centre parallel to the incoming bundle to locate the point. For a diverging lens use the backward extensions.',
      'ආනත සමාන්තර කදම්බයක් නාභි තලයේ ප්‍රධාන අක්ෂයෙන් ඉවත ලක්ෂ්‍යයකට එක් වේ. ප්‍රකාශ කේන්ද්‍රය හරහා කිරණය ඇඳ එය සොයන්න. අපසාරී කාචයකදී නිර්ගත කිරණ පසුපසට දිගු කරන්න.',
    ],
  ],
  electricity: [
    [
      'This is the cover of the current electricity notebook. The discussion of charge carriers begins on page 2.',
      'ධාරා විද්‍යුතය පොතේ කවරයයි. ආරෝපණ වාහක පිළිබඳ පාඩම ඊළඟ පිටුවෙන් ඇරඹේ.',
    ],
    [
      'An electric current is a directed flow of charge. Metals, electrolytes and ionised gases differ in the particles that carry charge.',
      'විද්‍යුත් ධාරාව යනු ආරෝපණ දිශානුගතව ගලා යාමයි. වාහක වර්ගය මාධ්‍යය අනුව වෙනස් වේ.',
    ],
    [
      'Free electrons move randomly in a metal without an applied field. An electric field adds a small directed drift to the random motion.',
      'ලෝහයක අහඹු ලෙස චලනය වන නිදහස් ඉලෙක්ට්‍රෝන ක්ෂේත්‍රයක් යෙදූ විට එයට විරුද්ධ දිශාවට ප්ලාවනය වේ.',
    ],
    [
      'In an electrolyte positive and negative ions travel towards opposite electrodes. Both movements contribute to conventional current in the same direction.',
      'විද්‍යුත් විච්ඡේද්‍යයක ධන හා ඍණ අයන විරුද්ධ දිශාවලට ගියත් දෙවර්ගයම එකම දිශාවේ ධාරාවට දායක වේ.',
    ],
    [
      'Count the net charge passing a cross section during a time interval. For steady current the charge increases linearly with time.',
      'හරස්කඩක් හරහා ගිය ශුද්ධ ආරෝපණය කාලයෙන් බෙදූ විට මධ්‍යන්‍ය ධාරාව ලැබේ.',
      'Q = It • Q = Ne',
    ],
    [
      'One coulomb per second is one ampere. Divide the current by the area normal to flow to obtain current density.',
      'තත්පරයට කූලෝමයක් ඇම්පියරයකි. ධාරාව එයට ලම්බ වර්ගඵලයෙන් බෙදා ධාරා ඝනත්වය සොයන්න.',
      '1 A = 1 C s⁻¹ • J = I/A • A m⁻²',
    ],
    [
      'Convert the time to seconds and the current to amperes before calculating transferred charge. Divide by the elementary charge for the electron count.',
      'ගිය ආරෝපණය සෙවීමට කාලය තත්පරවලටත් ධාරාව ඇම්පියරවලටත් හරවන්න.',
      'N = It/(1.6 × 10⁻¹⁹ C)',
    ],
    [
      'In time t the carriers within a cylinder of length equal to the drift distance cross the end face.',
      'ප්ලාවිත දුරට සමාන දිගක් ඇති සිලින්ඩරයේ වාහක ගණනින් හරස්කඩ හරහා යන ආරෝපණය සොයන්න.',
      'ℓ = vᴅt • N = nAvᴅt • Q = nAevᴅt',
    ],
    [
      'At fixed current a smaller cross section requires a greater drift speed. Carrier density means the number per unit volume.',
      'එකම ධාරාව සඳහා හරස්කඩ කුඩා වන විට ප්ලාවිත වේගය වැඩි වේ. වාහක ඝනත්වය යනු ඒකක පරිමාවේ වාහක ගණනයි.',
      'I = nAevᴅ • vᴅ = I/(nAe)',
    ],
    [
      'Calculate the average current from the given charge and time. The drift travel time follows from the length of the conductor.',
      'ආරෝපණයෙන් හා කාලයෙන් ධාරාව සොයන්න. කම්බියේ දිග ප්ලාවිත වේගයෙන් බෙදා ගමන් කාලය ගන්න.',
      '45 C/4500 s = 0.01 A • 10 mm² = 10⁻⁵ m² • t = nAeL/I',
    ],
    [
      'Resistance describes opposition to current. Compare wires by controlling their material, temperature, length and cross section.',
      'ධාරාවට ඇති බාධාව ප්‍රතිරෝධයයි. කම්බි සසඳන විට ද්‍රව්‍යය හා උෂ්ණත්වය පාලනය කරන්න.',
      'R = V/I • 1 Ω = 1 V A⁻¹',
    ],
    [
      'Doubling wire length doubles resistance. Doubling area halves it. The constant of proportionality is the material resistivity.',
      'දිග දෙගුණ කළ විට ප්‍රතිරෝධය දෙගුණ වේ. හරස්කඩ වර්ගඵලය දෙගුණ කළ විට එය අඩක් වේ.',
      'R = ρL/A • ρ = RA/L • Ω m',
    ],
    [
      'For a circular wire substitute the diameter into the area formula. Plot the dependence on length with the diameter held fixed.',
      'වෘත්තාකාර කම්බියේ විෂ්කම්භයෙන් වර්ගඵලය ගණනය කර දිග සමඟ ප්‍රතිරෝධය වෙනස් වන ආකාරය අඳින්න.',
      'A = πd²/4 • R = 4ρL/(πd²)',
    ],
    [
      'The resistance versus area curve falls as a reciprocal. The graph against resistivity at fixed dimensions is straight. Conductance is the reciprocal of resistance.',
      'ප්‍රතිරෝධය හරස්කඩ වර්ගඵලයට ප්‍රතිලෝමවත් නියත මාන සඳහා ප්‍රතිරෝධකතාවට අනුලෝමවත් සමානුපාතිකය.',
      'G = 1/R',
    ],
    [
      'Conductivity is the reciprocal of resistivity. Its unit is siemens per metre. Higher conductivity permits a larger current density at fixed field.',
      'සන්නායකතාව ප්‍රතිරෝධකතාවේ පරස්පරයයි. ඒකකය මීටරයට සීමන්ස් වේ.',
      'σ = 1/ρ • J = σE',
    ],
    [
      'Combine the measured wire diameter, length and resistance to determine the resistivity. Square the diameter conversion factor.',
      'මනින ලද දිග, විෂ්කම්භය හා ප්‍රතිරෝධයෙන් ප්‍රතිරෝධකතාව සොයන්න. විෂ්කම්භය වර්ග කරන්න.',
      'ρ = Rπd²/(4L)',
    ],
    [
      'Change centimetres to metres and square millimetres to square metres separately in the wire calculation.',
      'දිග මීටරවලට හරවන්න. වර්ග මිලිමීටර වර්ග මීටර කිරීමට පරිවර්තන ගුණකය වර්ග කරන්න.',
      'L = 0.40 m • A = 4 × 10⁻⁶ m² • R = 4 × 10⁻⁵ × 0.40/(4 × 10⁻⁶) = 4 Ω',
    ],
    [
      'Use the calculated resistance to find the current, then determine current density and electron drift speed in that section.',
      'ප්‍රතිරෝධයෙන් ධාරාවත් ඉන් ධාරා ඝනත්වය හා ඉලෙක්ට්‍රෝන ප්ලාවිත වේගයත් සොයන්න.',
      'I = V/R • J = I/A • vᴅ = J/(ne)',
    ],
    [
      'Stretch a wire without changing its volume or resistivity. Its area decreases in the same ratio as its length increases.',
      'පරිමාව හා ප්‍රතිරෝධකතාව නියතව කම්බිය ඇදීමේදී හරස්කඩ අඩු වේ. ප්‍රතිරෝධය දිගෙහි වර්ගයට සමානුපාතික වේ.',
      'A₁L₁ = A₂L₂ • R₂/R₁ = (L₂/L₁)² • 4 Ω → 16 Ω',
    ],
    [
      'Cutting the wire into equal pieces divides each resistance by the number of pieces. Reconnecting the pieces in parallel divides it again.',
      'සමාන කැබලිවලට කැපූ විට එක් කැබැල්ලක ප්‍රතිරෝධය මුළු ප්‍රතිරෝධය කැබලි ගණනින් බෙදූ අගයයි.',
      'R′ = R/n²',
    ],
    [
      'For small changes of temperature the resistance increase is proportional to both the original resistance and the temperature rise.',
      'සුළු උෂ්ණත්ව වෙනසකදී ප්‍රතිරෝධ වෙනස මුල් ප්‍රතිරෝධයටත් උෂ්ණත්ව වෙනසටත් සමානුපාතිකය.',
      'ΔR = αR₀ΔT • R = R₀(1 + αΔT)',
    ],
    [
      'A positive temperature coefficient describes increasing resistance with temperature. A negative coefficient describes decreasing resistance. Specify the reference temperature.',
      'උෂ්ණත්ව සංගුණකය ධන නම් රත් කරන විට ප්‍රතිරෝධය වැඩි වේ. ඍණ නම් අඩු වේ.',
      'α = ΔR/(R₀ΔT)',
    ],
    [
      'Write the resistance at each temperature relative to zero degrees. Divide the equations to eliminate the unknown reference resistance.',
      'සෙල්සියස් අංශක බිංදුවට සාපේක්ෂව ප්‍රතිරෝධ දෙක ලියා සමීකරණ බෙදා මුල් ප්‍රතිරෝධය ඉවත් කරන්න.',
      'R₁/R₂ = (1 + αt₁)/(1 + αt₂)',
    ],
    [
      'Solve the two temperature equations for the coefficient and substitute back to recover the resistance at zero degrees.',
      'උෂ්ණත්ව දෙකට අදාළ සමීකරණ විසඳා සංගුණකය සොයා නැවත ආදේශ කර මුල් ප්‍රතිරෝධය ගන්න.',
      'α = (R₂ − R₁)/(R₁t₂ − R₂t₁)',
    ],
    [
      'On a resistance against temperature graph the vertical intercept gives the initial resistance. Divide the gradient by that intercept to obtain the coefficient.',
      'ප්‍රතිරෝධය හා උෂ්ණත්වය අතර ප්‍රස්තාරයේ සිරස් අන්තඃඛණ්ඩය මුල් ප්‍රතිරෝධයයි.',
      'm = αR₀',
    ],
    [
      'The same linear approximation applies to resistivity when dimensional changes are negligible. Use a difference of temperatures in kelvin or degrees Celsius.',
      'මාන වෙනස්වීම් නොසලකා හැරිය හැකි විට ප්‍රතිරෝධකතාවට ද එම රේඛීය සම්බන්ධය යෙදේ.',
      'ρₜ = ρ₀(1 + αt)',
    ],
    [
      'Ohm’s law requires constant physical conditions. A constant voltage to current ratio identifies an ohmic conductor.',
      'ඕම් නියමය අනුව භෞතික තත්ත්ව නියත විට විභව අන්තරය හා ධාරාව අතර අනුපාතය නියතය.',
      'V = IR • R = ρL/A',
    ],
    [
      'A straight current against voltage graph through the origin has slope equal to conductance. Heating a lamp filament makes this slope decrease at larger voltages.',
      'මූලය හරහා යන ධාරා හා වෝල්ටීයතා සරල රේඛාවේ අනුක්‍රමණය සන්නයනයයි.',
      'I/V = 1/R',
    ],
    [
      'Find resistance from a chosen operating point on the characteristic. Use consistent units when calculating the cross section from wire dimensions.',
      'ලක්ෂණ වක්‍රයේ තෝරාගත් ලක්ෂ්‍යයේ වෝල්ටීයතාව ධාරාවෙන් බෙදා එහි ප්‍රතිරෝධය ගන්න.',
      'R = 6 V/0.3 A = 20 Ω • A = ρL/R',
    ],
    [
      'Compare the resistance before and after a change of dimensions. Using a ratio removes the common resistivity for wires of the same material.',
      'මාන වෙනස් වීමට පෙර හා පසු ප්‍රතිරෝධ අනුපාතය ගත් විට පොදු ප්‍රතිරෝධකතාව ඉවත් වේ.',
      'R₂/R₁ = L₂A₁/(L₁A₂)',
    ],
    [
      'Resistors are in series when the same current must pass successively through each one. A bend in a wire does not create a branch.',
      'එකම ධාරාව අනුක්‍රමයෙන් ගමන් කරන ප්‍රතිරෝධක ශ්‍රේණිගතය. කම්බියේ හැඩය එයට බල නොපායි.',
    ],
    [
      'Replace a group of resistors by a single resistance drawing the same current for the same terminal voltage. Identify the two external terminals first.',
      'එකම අග්‍ර විභව අන්තරයට එකම ධාරාවක් ගන්නා තනි ප්‍රතිරෝධයකින් ජාලය ප්‍රතිස්ථාපනය කළ හැකිය.',
    ],
    [
      'Add the potential drops along a series chain. The voltage across each component is proportional to its resistance.',
      'ශ්‍රේණිගත විභව බැසීම් එකතු වේ. එක් එක් බැසීම එහි ප්‍රතිරෝධයට සමානුපාතිකය.',
      'Rₛ = 4 Ω + 2 Ω = 6 Ω • V₁ = VR₁/(R₁ + R₂)',
    ],
    [
      'Parallel branches share both endpoints and have the same potential difference. Adding their currents gives the total conductance.',
      'සමාන්තර ශාඛාවල අග්‍ර පොදු නිසා විභව අන්තර සමානය. ශාඛා ධාරාවල එකතුව මුළු ධාරාවයි.',
      '1/Rₚ = 1/R₁ + 1/R₂ + 1/R₃',
    ],
    [
      'Current divides inversely with resistance. For two parallel paths use the product divided by the sum.',
      'සමාන්තර ශාඛාවල ධාරාව ප්‍රතිරෝධයට ප්‍රතිලෝමව බෙදේ. ප්‍රතිරෝධ දෙකේ ගුණිතය එකතුවෙන් බෙදා සමක ප්‍රතිරෝධය ගන්න.',
      'I₁/I₂ = R₂/R₁ • Rₚ = R₁R₂/(R₁ + R₂)',
    ],
    [
      'Equal parallel branches carry equal shares of the current. Replace the parallel group before adding the series sections.',
      'සමාන සමාන්තර ශාඛාවලට ධාරාව සමානව බෙදේ. පළමුව ඒවායේ සමකය සොයන්න.',
      'Rₚ = R/n • 6 Ω ∥ 3 Ω = 2 Ω',
    ],
    [
      'Mark all points connected by uninterrupted ideal wire with the same potential. A resistor between two such points carries zero current.',
      'පරිපූර්ණ කම්බියකින් සෘජුව සම්බන්ධ ලක්ෂ්‍ය සම විභව වේ. ඒ අතර ප්‍රතිරෝධකයක ධාරාව ශූන්‍යය.',
      'Vₐ = Vᵦ ⇒ Iₐᵦ = 0',
    ],
    [
      'Redraw a diagonal wire as a single node. In the rectangular network the remaining vertical branches then share their endpoints.',
      'විකර්ණ කම්බියේ දෙකෙළවර එකම සන්ධියක් ලෙස නැවත ඇඳ සමාන්තර ශාඛා හඳුනාගන්න.',
    ],
    [
      'Follow each branch to its terminal before combining the crossed network. A crossing without a junction leaves the two paths independent.',
      'හරස් වන රැහැන් අතර සන්ධියක් ලකුණු කර නැති විට ඒවා වෙන වෙනම අග්‍ර දක්වා අනුගමනය කරන්න.',
    ],
    [
      'An ideal bypass removes the voltage across a resistor. An open branch draws zero current. Reduce the inner parallel pair first.',
      'ලුහුවූ ප්‍රතිරෝධකයේ විභව අන්තරයත් විවෘත ශාඛාවේ ධාරාවත් ශූන්‍ය වේ.',
      'R ∥ 0 = 0 • R ∥ ∞ = R • 4 ∥ (1 + 4 ∥ 4 + 1) = 2 Ω',
    ],
    [
      'Symmetric branches of equal resistance have equal midpoint potentials. Remove the link between these points when calculating the terminal resistance.',
      'සමමිතික සමාන ශාඛාවල මධ්‍ය ලක්ෂ්‍ය සම විභව බැවින් ඒවා යා කරන කම්බිය ඉවත් කළ හැකිය.',
    ],
    [
      'In the triangular networks follow the axis that interchanges identical branches. Equal potentials can be joined without changing the terminal current.',
      'ත්‍රිකෝණ ජාලයේ සමාන ශාඛා එකිනෙකට මාරු වන සමමිති අක්ෂයෙන් සම විභව ලක්ෂ්‍ය සොයන්න.',
    ],
    [
      'For nested triangles and squares reduce identical paths together. Keep resistors on the symmetry line only when their endpoints differ in potential.',
      'එකිනෙක තුළ පිහිටි ත්‍රිකෝණ හා චතුරස්‍රවල සමාන මාර්ග එක් කර අක්ෂය මත ප්‍රතිරෝධක වෙනම සලකන්න.',
    ],
    [
      'Distinguish a central junction connecting all four arms from two independent diagonals. Redraw the equivalent branches before adding resistances.',
      'විකර්ණ දෙක මැදදී සම්බන්ධ වුවහොත් බාහු හතරටම පොදු සන්ධියකි. සම්බන්ධය අනුව ජාලය නැවත අඳින්න.',
    ],
    [
      'For the hexagonal network label each set of equivalent vertices. Resistances between two such sets act in parallel.',
      'ෂඩාස්‍රයේ සම විභව ශීර්ෂ කාණ්ඩ කරන්න. කාණ්ඩ දෙකක් අතර ප්‍රතිරෝධක සමාන්තර වේ.',
    ],
    [
      'A balanced Wheatstone bridge has no detector current. The two divider fractions agree and determine the unknown arm.',
      'වීට්ස්ටන් සේතුව සමතුලිත විට අනාවරකයේ ධාරාව ශූන්‍යය. බාහු ප්‍රතිරෝධ අනුපාත සමාන වේ.',
      'P/Q = R/S • PS = QR • S = QR/P',
    ],
    [
      'When measuring across opposite corners of a resistor cube the three nearest vertices are equivalent. Combine the edges in groups of three, six and three.',
      'ඝනකයේ ප්‍රතිවිරුද්ධ ශීර්ෂ අතර මනින විට එක් අග්‍රයට යාබද ශීර්ෂ තුන සම විභවය.',
      'Rₑ = R/3 + R/6 + R/3 = 5R/6',
    ],
    [
      'In a wheel of equal resistors a spoke joining points of equal potential is inactive. Use the balanced bridge condition on each symmetric section.',
      'සමාන ප්‍රතිරෝධක රෝදයක සම විභව ලක්ෂ්‍ය යා කරන අරය දිගේ ධාරාවක් නොයයි.',
    ],
    [
      'After reducing the triangular network consider the heating of a wire. Electrical work increases with current squared for fixed resistance and duration.',
      'ත්‍රිකෝණ ජාලයේ සමකය සෙවූ පසු කම්බිය රත් වීම සලකන්න. විද්‍යුත් කාර්යයෙන් අභ්‍යන්තර ශක්තිය වැඩි වේ.',
      'W ∝ I²Rt',
    ],
    [
      'Joule’s law gives the energy dissipated as heat. Divide by the operating time to obtain the electrical power.',
      'ජූල් නියමයෙන් තාපය ලෙස වැය වූ ශක්තිය ලැබේ. එය කාලයෙන් බෙදා ක්ෂමතාව සොයන්න.',
      'W = I²Rt = VIt • P = W/t',
    ],
    [
      'Use the voltage form of the power equation for parallel loads and the current form for series loads. Convert energy bills to joules.',
      'සමාන්තර භාර සඳහා වෝල්ටීයතාවත් ශ්‍රේණිගත භාර සඳහා ධාරාවත් ඇසුරින් ක්ෂමතාව සසඳන්න.',
      'P = VI = I²R = V²/R • 1 kWh = 3.6 × 10⁶ J',
    ],
    [
      'A cell converts another form of energy into electrical energy and maintains charge circulation. Its symbol has a longer line at the positive terminal.',
      'කෝෂයක් වෙනත් ශක්තියක් විද්‍යුත් ශක්තිය බවට හරවා පරිපථයේ ආරෝපණ ගමන පවත්වා ගනී.',
    ],
    [
      'Electromotive force measures energy supplied by the source per unit charge passing through it.',
      'විද්‍යුත්ගාමක බලය යනු ඒකක ආරෝපණයකට ප්‍රභවයෙන් සැපයෙන ශක්තියයි.',
      'ε = W/Q • W = εIt • 1 V = 1 J C⁻¹',
    ],
    [
      'Terminal voltage measures useful energy per coulomb delivered to the external circuit. Part of the source energy heats the internal resistance.',
      'අග්‍ර විභව අන්තරය යනු කූලෝමයකට බාහිර පරිපථයට ලැබෙන ශක්තියයි. කොටසක් කෝෂය තුළ වැය වේ.',
      'P = VI • Pᵢ = I²r',
    ],
    [
      'Balance energy supplied by the cell against heat in the external and internal resistors during the same time.',
      'එකම කාලයේ කෝෂය සපයන ශක්තිය බාහිර හා අභ්‍යන්තර ප්‍රතිරෝධවල තාප එකතුවට සමාන කරන්න.',
      'εIt = I²Rt + I²rt • ε = V + Ir',
    ],
    [
      'A discharging cell has a terminal voltage below its electromotive force. A charging current reverses the sign of the internal voltage drop.',
      'විසර්ජනයේදී අග්‍ර වෝල්ටීයතාව විද්‍යුත්ගාමක බලයට වඩා අඩුය. ආරෝපණයේදී එය වැඩිය.',
      'V = ε − Ir • V = ε + Ir',
    ],
    [
      'Include internal resistance in the series total. The terminal voltage equals the drop across the external resistance alone.',
      'මුළු ශ්‍රේණිගත ප්‍රතිරෝධයට අභ්‍යන්තර ප්‍රතිරෝධය එකතු කරන්න. බාහිර බැසීම අග්‍ර වෝල්ටීයතාවයි.',
      'I = ε/(R + r) • 6/(5 + 1) = 1 A • V = 5 V',
    ],
    [
      'Reduce the parallel branches before adding the cell resistance. Check the two different supply currents obtained from the networks.',
      'සමාන්තර ශාඛාවල සමකයට කෝෂ ප්‍රතිරෝධය එක් කර සැපයුම් අවස්ථා දෙකේ ධාරා සසඳන්න.',
      '4 + (6 ∥ 3) = 6 Ω • I₁ = 21/7 = 3 A • 6 ∥ 3 ∥ 2 = 1 Ω • I₂ = 20/2 = 10 A',
    ],
    [
      'Choose a direction around each cell loop. Add aiding voltages and subtract opposing voltages while adding all the internal resistances.',
      'පුඩුව වටා දිශාවක් තෝරා ආධාරක කෝෂවල විද්‍යුත්ගාමක බල එකතු කර විරුද්ධ ඒවා අඩු කරන්න.',
      'I = (ε₁ − ε₂)/(R + r₁ + r₂)',
    ],
    [
      'Trace the wires to combine points at the same potential. In (a) a 4 Ω resistor is in series with three parallel 4 Ω resistors. The 3.75 A result assumes an ideal 20 V source. Including its marked 1 Ω changes the answer. In (b) two pairs of parallel 6 Ω resistors are in series. In (c) the four 4 Ω arms balance, so the middle resistor carries no current.',
      'සන්නායක ඔස්සේ සමාන විභව ඇති ලක්ෂ්‍ය හඳුනාගන්න. (a) හි සමාන්තර 4 Ω ප්‍රතිරෝධක තුනට තවත් 4 Ω ප්‍රතිරෝධකයක් ශ්‍රේණිගතය. 3.75 A ලැබෙන්නේ 20 V කෝෂයේ අභ්‍යන්තර ප්‍රතිරෝධය නොසලකා හැරිය විටය. (b) හි සමාන්තර 6 Ω යුගල දෙක ශ්‍රේණිගතය. (c) හි 4 Ω බාහු හතර තුලිත නිසා මැද ධාරාව ශූන්‍යයි.',
      'Rₐ = 4 + 4/3 = 16/3 Ω • Iₐ(r = 0) = 3.75 A • Iₐ(r = 1 Ω) = 60/19 A • I(b) = 35/(3 + 3 + 1) = 5 A • I(c) = 20/(4 + 1) = 4 A',
    ],
    [
      'Choose the earthed point as zero potential. Walk around the loop adding source rises and subtracting drops in the direction of current.',
      'භූගත ලක්ෂ්‍යයේ විභවය ශූන්‍ය ලෙස ගෙන පුඩුව දිගේ විභව නැගීම් එක් කර බැසීම් අඩු කරන්න.',
      'Vᵦ = Vₐ + ε − IR',
    ],
    [
      'An ideal source raises potential when traversed from its negative to positive terminal. Reversing the path changes the sign of the potential difference.',
      'පරිපූර්ණ ප්‍රභවයේ ඍණ අග්‍රයේ සිට ධන අග්‍රයට විභවය වැඩි වේ. විරුද්ධ ගමනේදී අඩු වේ.',
      'Vₐᵦ = −Vᵦₐ',
    ],
    [
      'When one end of a resistor is grounded its other end may be positive or negative. Use the current arrow to determine the higher potential.',
      'ප්‍රතිරෝධකයක එක් අග්‍රයක් භූගත කළ විට අනෙක් අග්‍රයේ විභව ලකුණ ධාරා දිශාවෙන් තීරණය වේ.',
      'Vₐ − Vᵦ = IR',
    ],
    [
      'Across a discharging source subtract the internal drop. If current enters the positive terminal add that drop.',
      'විසර්ජනයේදී අභ්‍යන්තර බැසීම අඩු කරන්න. ධන අග්‍රයට ධාරාව ඇතුළු වුවහොත් එය එකතු කරන්න.',
      '10 − 2 × 1 = 8 V • 10 + 2 × 1 = 12 V',
    ],
    [
      'Find the effective load seen by each battery using the shorted branches. Calculate the current before assigning potentials to the labelled corners.',
      'ලුහුවූ ශාඛා හඳුනා එක් එක් බැටරියට සම්බන්ධ සමක භාරය හා ධාරාව සොයන්න.',
      'V = IR = ε − Ir',
    ],
    [
      'An isolated cell with an open external path has no internal voltage loss. Grounding one terminal determines the absolute potential of the other.',
      'බාහිර පරිපථය විවෘත කෝෂයක ධාරාවක් නැති බැවින් අභ්‍යන්තර විභව බැසීමක් නැත.',
      'I = 0 • V = ε',
    ],
    [
      'Compare the potential of the ungrounded terminal when the positive and negative ends are grounded in turn.',
      'ධන අග්‍රය භූගත කළ විට අනෙක් අග්‍රය ඍණ වේ. ඍණ අග්‍රය භූගත කළ විට අනෙක් අග්‍රය ධන වේ.',
      'V₊ = 0 ⇒ V₋ = −ε • V₋ = 0 ⇒ V₊ = ε',
    ],
    [
      'For opposing sources the larger electromotive force drives current into the smaller cell. The smaller cell receives electrical energy.',
      'ප්‍රතිවිරුද්ධ කෝෂ දෙකක විශාල විද්‍යුත්ගාමක බලය ඇති කෝෂයෙන් කුඩා කෝෂය ආරෝපණය වේ.',
      'I = (ε₁ − ε₂)/(R + r₁ + r₂) • V₂ = ε₂ + Ir₂',
    ],
    [
      'Trace potential from the marked earth point through each source. Points separated by an open gap can have a finite potential difference even when current is zero.',
      'භූගත ලක්ෂ්‍යයේ සිට එක් එක් ප්‍රභවය හරහා විභවය සොයන්න. විවෘත හිඩැස දෙපස විභව වෙනස් විය හැකිය.',
    ],
    [
      'The broken path carries no current. Cross the two sources in order to find the voltage at the free end relative to earth.',
      'බිඳුණු මාර්ගයේ ධාරාව ශූන්‍යය. ප්‍රභව දෙක පිළිවෙළින් පසු කර අග්‍ර විභවය ගණනය කරන්න.',
      'Vᴅ = 0 • Vᴀ = Vʙ = 5 V • Vʙ − Vᴄ = 10 V • Vᴄ = −5 V',
    ],
    [
      'Reduce the two parallel paths in the triangle. The node potential difference determines the two branch currents and their sum checks the supply current.',
      'ත්‍රිකෝණයේ සමාන්තර මාර්ග දෙකේ සමකය සොයා පොදු විභව අන්තරයෙන් ශාඛා ධාරා ගන්න.',
      '3 Ω ∥ 6 Ω = 2 Ω • I = 24/8 = 3 A • Vʙ = 15 V • Vᴄ = 21 V • 6/3 + 6/6 = 3 A',
    ],
    [
      'For a network with several sources assign a common reference potential. Check a node voltage by reaching the same node along a second path.',
      'ප්‍රභව කිහිපයකට පොදු විභව මූලයක් ගන්න. විවිධ මාර්ග ඔස්සේ එකම සන්ධියේ විභවය පරීක්ෂා කරන්න.',
    ],
    [
      'An unloaded divider has equal current through its two sections. The output fraction is the resistance below the tapping point divided by the total.',
      'භාර රහිත විභව බෙදුමේ කොටස් දෙකෙහි ධාරාව සමානය. ප්‍රතිදාන භාගය අදාළ ප්‍රතිරෝධය හා මුළු ප්‍රතිරෝධය අතර අනුපාතයයි.',
      'Vₒ/V = R₂/(R₁ + R₂)',
    ],
    [
      'A sliding contact divides a uniform wire into two lengths. The voltage across a section is proportional to its length when the output draws no current.',
      'සර්පණ ස්පර්ශය ඒකාකාර කම්බිය දෙකට බෙදයි. කොටසක විභව අන්තරය එහි දිගට සමානුපාතිකය.',
      'Vₓ = Vx/L',
    ],
    [
      'Connecting a load across the lower section reduces its effective resistance. Recalculate the division using the parallel combination.',
      'පහළ කොටසට සමාන්තරව භාරයක් යෙදූ විට එහි සමක ප්‍රතිරෝධය අඩු වේ. නව ප්‍රතිදානය සොයන්න.',
      'R′ = R₂Rʟ/(R₂ + Rʟ) • Vₒ = VR′/(R₁ + R′)',
    ],
    [
      'In divider 3 the three equal 3R branches in parallel reduce to R. This takes one third of the input. In divider 4 halve the first stage output. In divider 5 take two thirds of the voltage across the loaded first stage.',
      'තුන්වන බෙදුමේ සමාන්තර 3R ශාඛා තුනේ සමක ප්‍රතිරෝධය R වේ. ඊට ආදානයෙන් තුනෙන් එකක් ලැබේ. හතරවන බෙදුමේ පළමු අදියරේ ප්‍රතිදානයෙන් අඩක්ද පස්වැනි බෙදුමේ මුල් අදියරේ ප්‍රතිදානයෙන් තුනෙන් දෙකක්ද ගන්න.',
      '3R ∥ 3R ∥ 3R = R • Vₒ₃ = V/3 • Vₒ₄ = (V/4) × ½ = V/8 • Vₒ₅ = (3V/5) × ⅔ = 2V/5',
    ],
    [
      'Reduce each ladder from the output end, then work forward multiplying the voltage fractions. The sixth network halves the voltage three times. In the seventh and eighth the last stage passes one third of its input.',
      'එක් එක් ඉණිමං ජාලය ප්‍රතිදාන කෙළවරේ සිට සරල කර ආදාන කෙළවරේ සිට වෝල්ටීයතා භාග ගුණ කරන්න. හයවැන්නේ තෙවරක් අඩකින් අඩු වේ. හත්වැන්නේ හා අටවැන්නේ අවසාන අදියරට ලැබෙන විභව අන්තරයෙන් තුනෙන් එකක් පිට වේ.',
      'Vₒ₆ = V × ½ × ½ × ½ = V/8 • Vₒ₇ = (V/5) × ⅓ = V/15 • Vₒ₈ = (3V/5) × ⅔ × ⅓ = 2V/15',
    ],
    [
      'At a junction between two parallel paths the larger resistance receives the smaller current. The numerator of the branch fraction contains the opposite resistance.',
      'සමාන්තර මාර්ග දෙකකින් වැඩි ප්‍රතිරෝධය ඇති මාර්ගයට අඩු ධාරාවක් බෙදේ.',
      'I₁ = IR₂/(R₁ + R₂)',
    ],
    [
      'First divide the cell voltage by the equivalent circuit resistance. Split this current at the first junction and verify that the branches recombine to the original value.',
      'කෝෂ වෝල්ටීයතාව සමක ප්‍රතිරෝධයෙන් බෙදා මුළු ධාරාව ගෙන සන්ධියේදී බෙදන්න.',
    ],
    [
      'Label the total current in each unbranched part of the loop. Current division within one parallel group does not alter the total entering the next group.',
      'ශාඛා නොවන කොටස්වල මුළු ධාරාව ලකුණු කර එක් එක් සමාන්තර කාණ්ඩයේ බෙදීම වෙනම සලකන්න.',
    ],
    [
      'Apply current division successively to the ladder and triangular circuits. For identical cells in equal series rows combine the row resistances in parallel.',
      'ඉණිමං හා ත්‍රිකෝණ පරිපථවල සෑම සන්ධියකටම පිළිවෙළින් ධාරා බෙදුම් නියමය යොදන්න.',
      'εₑ = nε • rₑ = nr/m',
    ],
    [
      'Kirchhoff’s junction rule follows from conservation of charge. Assign opposite signs to entering and leaving currents.',
      'ආරෝපණ සංස්ථිතිය අනුව සන්ධියකට එන ධාරා එකතුව ඉන් පිටවන ධාරා එකතුවට සමාන වේ.',
      'ΣI = 0 • I₁ = I₂ + I₃',
    ],
    [
      'Conservation of energy requires the algebraic sum of the potential changes in any closed circuit to vanish.',
      'ශක්ති සංස්ථිතිය අනුව සංවෘත පුඩුවක විභව වෙනස්කම්වල වීජීය එකතුව ශූන්‍ය වේ.',
      'Σε − ΣIR = 0',
    ],
    [
      'Draw an arrow for each branch current. At each junction equate incoming and outgoing currents. Around a closed loop count a cell from negative to positive as +ε and a resistor along the current as −IR. A negative solution reverses the assumed arrow.',
      'ශාඛා ධාරා සඳහා ඊතල යොදන්න. සන්ධියට එන හා පිටවන මුළු ධාරා සමාන කරන්න. පුඩුව වටා යන විට කෝෂයේ ඍණ අග්‍රයේ සිට ධන අග්‍රයට +ε ද ධාරාව දිගේ ප්‍රතිරෝධකය හරහා −IR ද ගන්න. ධාරාව ඍණ නම් සැබෑ දිශාව ඊතලයට විරුද්ධය.',
      'ΣIᵢₙ = ΣIₒᵤₜ • ΣΔV = 0',
    ],
    [
      'In the single loop the 6 V cell opposes the 10 V and 4 V cells. Divide the net emf by the total 21 Ω. In the next circuit split I into I₁ and I₂. Traverse the shared branch in opposite directions in the two loops.',
      'තනි පුඩුවේ 6 V කෝෂය 10 V හා 4 V කෝෂවලට විරුද්ධය. ඵලදායී විද්‍යුත්ගාමක බලය මුළු ප්‍රතිරෝධය වන 21 Ω න් බෙදන්න. ඊළඟ පරිපථයේ I ධාරාව I₁ හා I₂ ලෙස බෙදේ. පොදු ශාඛාව හරහා පුඩු දෙකේදී විරුද්ධ දිශාවලට යන්න.',
      '10 − 6 + 4 = 21I • I = 8/21 A • I = I₁ + I₂ • 4 − 2 = 5I + I₁ • 2 + 1 = 2I₂ − I₁',
    ],
    [
      'Put I₂ = I − I₁ in the second loop equation. Add three times the first equation to eliminate I₁. Substituting I back gives a negative I₁, so this branch carries 11/17 A against its arrow.',
      'දෙවන පුඩු සමීකරණයට I₂ = I − I₁ ආදේශ කරන්න. පළමු සමීකරණය තුනෙන් ගුණ කර එක් කිරීමෙන් I₁ ඉවත් වේ. ලැබෙන I අගය නැවත ආදේශ කළ විට I₁ ඍණ වේ. එම ශාඛාවේ ධාරාව ඊතලයට විරුද්ධව 11/17 A වේ.',
      '2 = 5I + I₁ • 3 = 2I − 3I₁ • 9 = 17I • I = 9/17 A • I₁ = −11/17 A • I₂ = I − I₁ = 20/17 A',
    ],
    [
      'In loop ABDEA the 4 V cell drives current through 3 Ω in the left path and 3 Ω in BD. In BCDB the 2 V cell opposes the chosen path. Double the first equation and add the second. As I and I₁ are equal, no current flows from B through C.',
      'ABDEA පුඩුවේ වම් මාර්ගයේ ප්‍රතිරෝධය 3 Ω වන අතර BD හි ද 3 Ω වේ. BCDB පුඩුවේ 2 V කෝෂය තෝරාගත් දිශාවට විරුද්ධය. පළමු සමීකරණය දෙගුණ කර දෙවැන්න එක් කරන්න. I සහ I₁ සමාන නිසා B සිට C හරහා ධාරාවක් නොයයි.',
      '4 = 3I + 3I₁ • −2 = 3I − 6I₁ • 6 = 9I • I = I₁ = 2/3 A • I − I₁ = 0 A',
    ],
    [
      'The 6 V source supplies I to junction A. Current I₁ follows diagonal AC and the rest follows ABC. Write the voltage sums for ACDA and ABCA. Eliminate I₁ and check that the two branch currents add to 9/11 A.',
      '6 V කෝෂයෙන් A සන්ධියට එන I ධාරාවෙන් I₁ කොටස AC විකර්ණය දිගේද ඉතිරිය ABC මාර්ගයේද යයි. ACDA හා ABCA පුඩු සඳහා විභව සමීකරණ ලියා I₁ ඉවත් කරන්න. ශාඛා ධාරාවල එකතුව 9/11 A බව පරීක්ෂා කරන්න.',
      '6 − 2 = 4I + 3I₁ • 1 = 3I − 6I₁ • 9 = 11I • I = 9/11 A • I₁ = 8/33 A • I − I₁ = 19/33 A',
    ],
    [
      'In the three-cell circuit A is earthed and each cell has 1 Ω internal resistance. Current I rises from E to B. Of this, I₁ passes through the 2 Ω resistor from B to C. The rest flows via A and the 4 Ω resistor to E. The 3 V cell opposes the 6 V cell in BCDEB. The 2 V cell aids it in BAEB. Multiply the equations by 5 and 3 to eliminate I₁.',
      'කෝෂ තුනක පරිපථයේ A භූගත කර ඇත. එක් කෝෂයක අභ්‍යන්තර ප්‍රතිරෝධය 1 Ω වේ. E සිට B වෙත එන I ධාරාවෙන් I₁ කොටස 2 Ω ප්‍රතිරෝධකය හරහා C වෙත යයි. ඉතිරිය A හා 4 Ω ප්‍රතිරෝධකය හරහා E වෙත යයි. BCDEB පුඩුවේ 3 V කෝෂය 6 V කෝෂයට විරුද්ධ වන අතර BAEB පුඩුවේ 2 V කෝෂය එයට ආධාර කරයි. I₁ ඉවත් කිරීමට සමීකරණ 5 න් හා 3 න් ගුණ කරන්න.',
      'Vₐ = 0 • 6 − 3 = I + 3I₁ • 6 + 2 = I + 5(I − I₁) • 15 = 5I + 15I₁ • 24 = 18I − 15I₁ • I = 39/23 A',
    ],
    [
      'Add the equations and substitute back for the currents. From earth the drop to E is 4(I − I₁). The 3 V cell is charging. Its positive terminal D is above E. For heat in the 4 Ω resistor and output from the 2 V cell use the left current. For the work done by the 6 V emf in 10 s use the full central current.',
      'සමීකරණ එකතු කර ධාරා සොයන්න. භූගත A සිට E දක්වා විභව බැස්ම 4(I − I₁) වේ. 3 V කෝෂය ආරෝපණය වන නිසා D හි විභවය E ට වඩා වැඩිය. 4 Ω ප්‍රතිරෝධකයේ තාපන ක්ෂමතාවට හා 2 V කෝෂයේ පිටතට දෙන ක්ෂමතාවට වම් ශාඛාවේ ධාරාව ගන්න. 6 V කෝෂය තත්පර 10 කදී කරන කාර්යයට මැද ශාඛාවේ මුළු ධාරාව ගන්න.',
      '23I = 39 • I₁ = 10/23 A • I − I₁ = 29/23 A • Vʙ = −17/23 V • Vᴇ = −116/23 V • Vᴇ − Vᴅ = −79/23 V • P₄Ω = 4(29/23)² ≈ 6.36 W • P₂ᵥ = (2 − 29/23)(29/23) ≈ 0.93 W • W₆ᵥ = 6 × (39/23) × 10 = 2340/23 J',
    ],
    [
      'To measure the current through R, break that branch and insert an ammeter in series. Before insertion only the load R and the internal resistance r limit the current. The same current must pass through both the ammeter and R.',
      'R හරහා ධාරාව මැනීමට එම ශාඛාව විසන්ධි කර ඇමීටරය ශ්‍රේණිගතව සවි කරන්න. සවි කිරීමට පෙර ධාරාව සීමා කරන්නේ භාරය R හා අභ්‍යන්තර ප්‍රතිරෝධය r ය. ඇමීටරය හා R හරහා එකම ධාරාව ගලයි.',
      'I = ε/(R + r) • Iₐ = Iᵣ',
    ],
    [
      'A real ammeter adds resistance Rₐ in series. This reduces the current it measures. Keep Rₐ small compared with R + r. An ideal ammeter has zero resistance and no voltage drop.',
      'සැබෑ ඇමීටරයක Rₐ ප්‍රතිරෝධය ශ්‍රේණිගතව එකතු වන නිසා මනින ධාරාව අඩු වේ. R + r ට සාපේක්ෂව Rₐ ඉතා කුඩා විය යුතුය. පරිපූර්ණ ඇමීටරයක ප්‍රතිරෝධය හා විභව බැස්ම ශූන්‍ය වේ.',
      'I′ = ε/(R + r + Rₐ) • I′/I = (R + r)/(R + r + Rₐ) • Rₐ > 0 ⇒ I′ < I',
    ],
    [
      'A voltmeter reads potential difference in volts. Connect it across the two ends of the component. The meter and R now have the same potential difference. A meter with internal resistance Rᵥ draws a small branch current.',
      'වෝල්ට්මීටරය විභව අන්තරය වෝල්ට්වලින් මනියි. එය උපාංගයේ දෙකෙළවරට සමාන්තරව යොදන්න. එවිට R හා මීටරය දෙපස විභව අන්තර සමානය. මීටරයේ අභ්‍යන්තර ප්‍රතිරෝධය Rᵥ නම් ඒ හරහා ද කුඩා ධාරාවක් ගලයි.',
      'Vᵥ = Vᵣ • Iᵥ = Vᵥ/Rᵥ',
    ],
    [
      'First find the voltage between A and B with the load R alone. When the meter is connected across AB, the source current splits into the load current and the meter current. This changes the external resistance.',
      'මුලින් R භාරය පමණක් ඇති විට A හා B අතර විභව අන්තරය සොයන්න. AB අතර මීටරය සවි කළ විට ප්‍රභව ධාරාව භාරය හා මීටරය අතර බෙදී යයි. එවිට බාහිර ප්‍රතිරෝධය වෙනස් වේ.',
      'I = ε/(R + r) • Vₐᵦ = IR = εR/(R + r) • I′ = I′₁ + I′₂',
    ],
    [
      'Replace the parallel load and voltmeter by R′ to calculate total current I′. Current division gives the part I′₁ through R. The resistance of the other branch, Rᵥ, appears in the numerator.',
      'සමාන්තර භාරය හා වෝල්ට්මීටරය වෙනුවට සමක ප්‍රතිරෝධය R′ යොදා මුළු ධාරාව I′ සොයන්න. ධාරා බෙදුම් නියමයෙන් R හරහා යන I′₁ සොයන විට අනෙක් ශාඛාවේ Rᵥ ලවයට යෙදේ.',
      'R′ = RRᵥ/(R + Rᵥ) • I′ = ε/(R′ + r) • I′₁ = I′Rᵥ/(R + Rᵥ) • I′₁ = εRᵥ/[RRᵥ + r(R + Rᵥ)]',
    ],
    [
      'Multiply the new load current by R. For a source with positive internal resistance, a finite meter resistance lowers the voltage. Increasing Rᵥ reduces the extra term rR/Rᵥ and brings the reading closer to the undisturbed value.',
      'නව භාර ධාරාව R න් ගුණ කරන්න. ප්‍රභවයේ අභ්‍යන්තර ප්‍රතිරෝධය ධන නම් පරිමිත ප්‍රතිරෝධයක් ඇති මීටරය නිසා වෝල්ටීයතාව අඩු වේ. Rᵥ වැඩි කරන විට rR/Rᵥ පදය අඩු වී පාඨාංකය මුල් අගයට ළඟා වේ.',
      'V′ₐᵦ = I′₁R = εR/(R + r + rR/Rᵥ) • Vₐᵦ = εR/(R + r) • Rᵥ → ∞ ⇒ V′ₐᵦ → Vₐᵦ',
    ],
    [
      'An ideal voltmeter has infinite resistance. Treat its branch as open when finding circuit currents. The ideal ammeter in series has no voltage drop. Across R the voltmeter reads the product of R and the ammeter reading.',
      'පරිපූර්ණ වෝල්ට්මීටරයක ප්‍රතිරෝධය අනන්තය. ධාරා සෙවීමේදී එම ශාඛාව විවෘත ලෙස ගන්න. ශ්‍රේණිගත පරිපූර්ණ ඇමීටරය හරහා විභව බැස්මක් නැත. R දෙපස වෝල්ට්මීටර පාඨාංකය R හා ඇමීටර පාඨාංකයේ ගුණිතයයි.',
      'Iᵥ = 0 • Vₐ = 0 • Vᵣ = IₐR',
    ],
    [
      'For 2 A through 10 Ω and a charging 4 V cell of internal resistance 1 Ω, the two drops add. For 4 A through 5 Ω and a discharging 18 V cell of internal resistance 2 Ω, the cell provides a rise. Subtract that rise from the resistor drop.',
      '2 A ධාරාවක් 10 Ω හරහා ගොස් අභ්‍යන්තර ප්‍රතිරෝධය 1 Ω වූ 4 V කෝෂය ආරෝපණය කරන විට විභව බැස්ම දෙක එක් කරන්න. 4 A ධාරාවක් 5 Ω හරහා යන දෙවැන්නේ 2 Ω අභ්‍යන්තර ප්‍රතිරෝධය ඇති 18 V කෝෂය විසර්ජනය වේ. එහි විභව නැග්ම ප්‍රතිරෝධකයේ බැස්මෙන් අඩු කරන්න.',
      'V₁ = 2 × 10 + (4 + 2 × 1) = 26 V • V₂ = 4 × 5 − (18 − 4 × 2) = 10 V',
    ],
    [
      'The ideal voltmeter between D and E opens the right branch. In ABEFA the 8 V and 2 V cells oppose. Include both 1 Ω internal resistances and the 2 Ω resistor. The 2 V cell is charging. With no drop in the right resistors D is 4 V below B.',
      'D හා E අතර පරිපූර්ණ වෝල්ට්මීටරය නිසා දකුණු ශාඛාවේ ධාරාවක් නොයයි. ABEFA පුඩුවේ 8 V හා 2 V කෝෂ විරුද්ධය. 1 Ω අභ්‍යන්තර ප්‍රතිරෝධ දෙක හා 2 Ω ප්‍රතිරෝධකය ගන්න. 2 V කෝෂය ආරෝපණය වේ. දකුණේ ප්‍රතිරෝධකවල විභව බැස්මක් නැති නිසා D හි විභවය B ට වඩා 4 V අඩුය.',
      '8 − 2 = (1 + 2 + 1)I • I = 1.5 A • Vʙ − Vᴇ = 2 + 1.5 × 1 = 3.5 V • |Vᴅ − Vᴇ| = |3.5 − 4| = 0.5 V',
    ],
    [
      'Subtract internal heating from the power of the 8 V source. With F earthed, A is at its terminal voltage. Now exchange the meters. No current passes through the central 2 V branch. The outer loop contains opposing 8 V and 4 V sources and 7 Ω in series.',
      '8 V ප්‍රභවයේ මුළු ක්ෂමතාවෙන් ඇතුළත තාපන ක්ෂමතාව අඩු කරන්න. F භූගත නිසා A හි විභවය අග්‍ර විභව අන්තරයට සමානය. මීටර මාරු කළ විට මැද 2 V ශාඛාවේ ධාරාව ශූන්‍යය. පිටත පුඩුවේ 8 V හා 4 V කෝෂ විරුද්ධවද 7 Ω ප්‍රතිරෝධය ශ්‍රේණිගතවද ඇත.',
      'P = 8 × 1.5 − 1.5² × 1 = 9.75 W • Vₐ = 8 − 1.5 × 1 = 6.5 V • 8 − 4 = (1 + 2 + 1 + 3)I • I = 4/7 A',
    ],
    [
      'Find the potential at A after allowing for the internal drop of the 8 V source. Subtract the drop across the 2 Ω resistor to reach B. The ideal voltmeter draws no current, so its other terminal is at the reference potential +2 V. The reading is the magnitude of the difference.',
      '8 V කෝෂයේ අභ්‍යන්තර විභව බැස්ම අඩු කර A හි විභවය සොයන්න. ඉන් 2 Ω ප්‍රතිරෝධකයේ විභව බැස්ම අඩු කළ විට B හි විභවය ලැබේ. පරිපූර්ණ වෝල්ට්මීටරය ධාරාවක් නොගන්නා නිසා අනෙක් අග්‍රයේ විභවය +2 V වේ. පාඨාංකය විභව වෙනසේ විශාලත්වයයි.',
      'V₂Ω = 2 × 4/7 = 8/7 V • Vₐ = 8 − 4/7 = 52/7 V • Vʙ = 52/7 − 8/7 = 44/7 V • Vₘ = |44/7 − 2| = 30/7 V',
    ],
    [
      'For a cell with fixed emf ε and internal resistance r, write (R + r)² as (R − r)² + 4Rr. Divide by R to show why load power peaks at R = r. The current there is ε/(2r). The largest current occurs at a short circuit, where the load power is zero.',
      'විද්‍යුත්ගාමක බලය ε හා අභ්‍යන්තර ප්‍රතිරෝධය r නියත නම් (R + r)² ප්‍රසාරණය කර R න් බෙදන්න. R = r විට භාරයට ලැබෙන ක්ෂමතාව උපරිම වන අතර ධාරාව ε/(2r) වේ. ධාරාව උපරිම වන්නේ ලුහු බැඳි විටය. එවිට භාර ක්ෂමතාව ශූන්‍යයි.',
      'I = ε/(R + r) • P = I²R = ε²/[4r + (R − r)²/R] • Pₘₐₓ = ε²/(4r) • I(R = r) = ε/(2r) • I(R = 0) = ε/r',
    ],
    [
      'Three identical resistors in parallel load a 12 V cell of internal resistance 2 Ω. For maximum power to the load, set the parallel equivalent equal to 2 Ω. Each resistor must be 6 Ω. The cell supplies 3 A in total, shared equally, and the efficiency is 50%.',
      'අභ්‍යන්තර ප්‍රතිරෝධය 2 Ω වූ 12 V කෝෂයට සමාන්තර සමාන ප්‍රතිරෝධක තුනක් යොදා ඇත. උපරිම භාර ක්ෂමතාවට සමක ප්‍රතිරෝධය 2 Ω කරන්න. එක් ප්‍රතිරෝධකය 6 Ω වේ. මුළු 3 A ධාරාව සමානව බෙදෙන අතර කාර්යක්ෂමතාව 50% කි.',
      'R/3 = 2 Ω • R = 6 Ω • I = 12/(2 + 2) = 3 A • I₁ = I/3 = 1 A • η = 2/(2 + 2) = ½',
    ],
    [
      'At this setting 36 W is generated by the emf, with 18 W lost inside the cell and 18 W delivered to the load. Next consider a Wheatstone bridge with P and Q in the upper path through C and R and S in the lower path through D. Both paths span A to B. Subtract their first voltage drops.',
      'මෙහි මුළු ක්ෂමතාව 36 W වේ. ඉන් 18 W කෝෂය තුළ වැය වී 18 W භාරයට ලැබේ. ඊළඟ වීට්ස්ටන් සේතුවේ ඉහළ ACB මාර්ගයේ P හා Q ද පහළ ADB මාර්ගයේ R හා S ද ඇත. මාර්ග දෙකේම මුළු විභව අන්තරය සමාන බැවින් මුල් විභව බැස්ම දෙකේ වෙනස ගන්න.',
      'εI = 12 × 3 = 36 W • I²r = 3² × 2 = 18 W • Pᴸ = 36 − 18 = 18 W • I₁(P + Q) = I₂(R + S) • Vᴅ − Vᴄ = I₁P − I₂R',
    ],
    [
      'Substitute the lower current in terms of the upper one. If P/Q exceeds R/S, D is above C in potential. Reversing the inequality puts C above D. Equal ratios mean equal potentials, so adding a detector between C and D causes no current.',
      'පහළ ශාඛාවේ ධාරාව ඉහළ ධාරාව ඇසුරෙන් ආදේශ කරන්න. P/Q අගය R/S ට වැඩි නම් D හි විභවය C ට වඩා වැඩිය. අඩු නම් C හි විභවය වැඩිය. අනුපාත සමාන විට C හා D අතර අනාවරකයක් සවි කළත් එහි ධාරාවක් නොගලයි.',
      'I₂ = I₁(P + Q)/(R + S) • Vᴅ − Vᴄ = I₁(PS − QR)/(R + S) • P/Q = R/S ⇒ Vᴅ = Vᴄ',
    ],
    [
      'Compare the left-to-right arm ratios to decide the direction through the middle resistor. In the first bridge D is the upper point and current flows down. In the second it flows up. In the last bridge the two ratios coincide and the 1 Ω central resistor carries no current.',
      'මැද ප්‍රතිරෝධකයේ ධාරා දිශාව සෙවීමට වමේ හා දකුණේ බාහුවල ප්‍රතිරෝධ අනුපාත සසඳන්න. පළමු සේතුවේ D ඉහළින් පිහිටයි. ධාරාව පහළට යයි. දෙවැන්නේ ඉහළට යයි. අවසාන සේතුවේ අනුපාත සමාන නිසා මැද 1 Ω ප්‍රතිරෝධකයේ ධාරාවක් නැත.',
      '2/3 < 4/5 ⇒ D → C • 4/5 > 6/8 ⇒ C → D • 2/4 = 5/10 ⇒ I = 0',
    ],
    [
      'Prove the converse of the balance rule. On path ACB divide the voltage drop across P by that across Q to cancel I₁. On ADB repeat for R and S to cancel I₂. Equal midpoint potentials make the two voltage ratios equal. Solve for the unknown arm S.',
      'තුලන නියමයේ විලෝමය පෙන්වීමට ACB හි P දෙපස විභව බැස්ම Q දෙපස විභව බැස්මෙන් බෙදා I₁ ඉවත් කරන්න. ADB හි R හා S සඳහා ද එසේ කර I₂ ඉවත් කරන්න. මධ්‍ය ලක්ෂ්‍යවල විභව සමාන විට අනුපාත දෙක සමාන වේ. නොදන්නා S සොයන්න.',
      'P/Q = (Vₐ − Vᴄ)/(Vᴄ − Vʙ) • R/S = (Vₐ − Vᴅ)/(Vᴅ − Vʙ) • Vᴄ = Vᴅ ⇒ P/Q = R/S • S = QR/P',
    ],
    [
      'In a moving-coil galvanometer the pointer deflection θ is proportional to current. A graph of θ against I is a straight line through the origin. Its slope gives current sensitivity. With coil resistance G constant, the terminal voltage is also proportional to the deflection.',
      'චල දඟර ගැල්වනෝමීටරයේ දර්ශක උත්ක්‍රමණය θ ධාරාවට සමානුපාතිකය. I ට එරෙහිව θ ප්‍රස්තාරය මූලය හරහා යන සරල රේඛාවකි. එහි අනුක්‍රමණය ධාරා සංවේදීතාවයි. දඟර ප්‍රතිරෝධය G නියත නම් අග්‍ර විභව අන්තරය ද උත්ක්‍රමණයට සමානුපාතිකය.',
      'θ = kI • k = θ/I • Vₐᵦ = IG = Gθ/k',
    ],
    [
      'A sensitive galvanometer reaches full deflection at a small current Iɡ. Simply inserting its coil in series adds resistance G and reduces the original current. To use it as an ammeter, reduce its effective resistance and protect the coil from excess current.',
      'සංවේදී ගැල්වනෝමීටරය කුඩා Iɡ ධාරාවකදී පූර්ණ උත්ක්‍රමණය ලබා දෙයි. දඟරය ශ්‍රේණිගතව සවි කිරීමෙන් G ප්‍රතිරෝධය එක් වී මුල් ධාරාව අඩු වේ. ඇමීටරයක් ලෙස යොදා ගැනීමට සමක ප්‍රතිරෝධය අඩු කර අධික ධාරාවෙන් දඟරය රැකිය යුතුය.',
      'I = ε/(R + r) • I′ = ε/(R + r + G) • I′ < I',
    ],
    [
      'Place a low-resistance shunt S across the galvanometer. At full scale only Iɡ flows through G. The shunt takes the remaining current and has the same voltage across it. For an n-fold increase in range divide the coil resistance by n − 1.',
      'ගැල්වනෝමීටරයට සමාන්තරව අඩු ප්‍රතිරෝධී ෂන්ටයක් S යොදන්න. පූර්ණ උත්ක්‍රමණයේදී G හරහා Iɡ ගලයි. ඉතිරිය ෂන්ටය හරහා ගලයි. දෙකෙළවර විභව අන්තර සමාන නිසා පරාසය n ගුණ කිරීමට G අගය n − 1 න් බෙදන්න.',
      'Iₛ = I − Iɡ • IɡG = (I − Iɡ)S • S = IɡG/(I − Iɡ) • n = I/Iɡ • S = G/(n − 1)',
    ],
    [
      'Convert a 10 Ω galvanometer with a 10 mA full-scale current to a 1 A ammeter. The shunt carries 990 mA at full scale. Both branches have the same 0.10 V drop, giving the shunt resistance.',
      'පූර්ණ උත්ක්‍රමණ ධාරාව 10 mA සහ ප්‍රතිරෝධය 10 Ω වන ගැල්වනෝමීටරය 1 A ඇමීටරයක් කරන්න. උපරිම පාඨාංකයේදී ෂන්ටය හරහා 990 mA යයි. ශාඛා දෙකේ විභව බැස්ම 0.10 V වන නිසා ෂන්ට ප්‍රතිරෝධය සොයන්න.',
      'Iₛ = 1000 − 10 = 990 mA • V = 0.010 × 10 = 0.10 V • S = 0.10/0.990 = 10/99 Ω',
    ],
    [
      'With the 10/99 Ω shunt, the coil carries one hundredth of the total. At 0.5 A it carries 5 mA, at 0.2 A it carries 2 mA. A pointer reading 6 mA means 0.6 A in the line and 594 mA through the shunt.',
      '10/99 Ω ෂන්ටය සමග දඟරයට මුළු ධාරාවෙන් සියයෙන් එකක් ලැබේ. 0.5 A සඳහා 5 mA ද 0.2 A සඳහා 2 mA ද ලැබේ. දර්ශකය 6 mA පෙන්වන විට මුළු ධාරාව 0.6 A හා ෂන්ට ධාරාව 594 mA වේ.',
      'Iɡ/I = S/(G + S) = 1/100 • I = 100 × 6 mA = 600 mA • Iₛ = 600 − 6 = 594 mA',
    ],
    [
      'For a 1 Ω coil that reaches full deflection at 1 mA, extend the range to 1 A. At full scale 999 mA bypasses the coil. The parallel combination has resistance 0.001 Ω. The line current is a thousand times the coil reading.',
      '1 Ω දඟරය 1 mA දී පූර්ණ උත්ක්‍රමණය ලබා දෙයි. පරාසය 1 A දක්වා වැඩි කිරීමට උපරිම ධාරාවේදී 999 mA ෂන්ටය හරහා යැවිය යුතුය. සමක ප්‍රතිරෝධය 0.001 Ω කි. මුළු ධාරාව දඟර පාඨාංකය මෙන් දහස් ගුණයකි.',
      'V = 0.001 × 1 = 0.001 V • S = 0.001/0.999 = 1/999 Ω • Rₐ = GS/(G + S) = 0.001 Ω • I = 1000Iɡ',
    ],
    [
      'Half-scale on the 1 mA coil means 0.5 A in the line. Of this 499.5 mA passes through the shunt. To measure voltage instead, first calculate the undisturbed drop across the external resistor AB. This is the value the voltmeter should reproduce.',
      '1 mA දඟරයේ අර්ධ පරිමාණ පාඨාංකයට අනුරූප මුළු ධාරාව 0.5 A වේ. ඉන් 499.5 mA ෂන්ටය හරහා යයි. වෝල්ටීයතාව මැනීම සලකන විට මුලින් මීටරය නොයොදා AB ප්‍රතිරෝධකය දෙපස විභව අන්තරය සොයන්න. මීටරයෙන් ලැබිය යුත්තේ එම අගයයි.',
      'I = 0.5 × 1000 mA = 0.5 A • Iₛ = 500 − 0.5 = 499.5 mA • Vₐᵦ = εR/(R + r)',
    ],
    [
      'Connecting the coil directly across AB diverts current from the load and may exceed the coil rating. Insert a large multiplier resistance in series with the coil. Connect this whole branch in parallel with R to limit the current and reduce loading.',
      'දඟරය කෙළින්ම AB අතර යෙදූ විට භාර ධාරාවෙන් කොටසක් ඒ හරහා ගොස් දඟරයේ සීමාව ඉක්මවිය හැකිය. දඟරයට ශ්‍රේණිගතව විශාල ප්‍රතිරෝධයක් එක් කරන්න. ධාරාව සීමා කර මීටරයේ බලපෑම අඩු කිරීමට මෙම ශාඛාව R ට සමාන්තරව යොදන්න.',
      'Rᵥ = G + Rₘ • Iᵥ = Vₐᵦ/(G + Rₘ) • Rᵥ ≫ R',
    ],
    [
      'For a 10 Ω coil with full-scale current 1 A, the maximum coil voltage is 10 V. To read 100 V the series resistor must take the remaining 90 V at 1 A. A tenfold increase in voltage range needs a multiplier nine times the coil resistance.',
      '10 Ω දඟරයක පූර්ණ උත්ක්‍රමණ ධාරාව 1 A නම් දඟරයට යෙදිය හැකි උපරිම විභව අන්තරය 10 V වේ. 100 V මැනීමට ඉතිරි 90 V ශ්‍රේණිගත ප්‍රතිරෝධකය දෙපස තිබිය යුතුය. පරාසය දස ගුණ කිරීමට දඟර ප්‍රතිරෝධය මෙන් නව ගුණයක් එක් කරන්න.',
      'Vɡ = 1 × 10 = 10 V • Rₘ = V/Iɡ − G = 100/1 − 10 = 90 Ω • Rₘ = (n − 1)G',
    ],
    [
      'At 50 V the 10 Ω coil and 90 Ω multiplier share voltage in the ratio 1 to 9. Multiply the original scale by ten. The 5 V mark reads 50 V on the new scale, and the pointer at the 8 V mark corresponds to 80 V across AB.',
      '50 V යෙදූ විට 10 Ω දඟරයට හා 90 Ω ශ්‍රේණිගත ප්‍රතිරෝධකයට 1 ට 9 අනුපාතයෙන් විභව අන්තරය බෙදේ. පැරණි පරිමාණය දහයෙන් ගුණ කරන්න. 5 V ලකුණ නව පරිමාණයේ 50 V වේ. දර්ශකය 8 V ලකුණේ නම් AB අතර විභව අන්තරය 80 V වේ.',
      'Vɡ = 50 × 10/100 = 5 V • Vᵣ = 50 × 90/100 = 45 V • Vₐᵦ = 10Vɡ • 8 V × 10 = 80 V',
    ],
  ],
  'matter-radiation': [
    [
      'Hot objects emit a continuous range of wavelengths. Thermal radiation includes infrared, visible light and ultraviolet. Heating a solid can make it glow red and then white.',
      'උණුසුම් ඝන වස්තුවක අඛණ්ඩ තාප විකිරණයට අධෝරක්ත, දෘශ්‍ය හා පාරජම්බුල කිරණ අයත්ය.',
      'c = fλ',
    ],
    [
      'At a surface, incoming radiation can be absorbed, reflected or transmitted. In thermal equilibrium a good absorber is also a good emitter at the same wavelength.',
      'පතන විකිරණය අවශෝෂණය, පරාවර්තනය හා සම්ප්‍රේෂණය වේ. සමතුලිතයේදී හොඳ අවශෝෂකයෙක් හොඳ විමෝචකයෙකි.',
      'a + r + t = 1',
    ],
    [
      'A ray entering a small hole suffers many reflections inside the dark cavity. Almost none returns through the opening. Spectral emissive power measures emission per unit area per unit wavelength.',
      'කුඩා සිදුරෙන් කුහරයට ඇතුළු වන කිරණ බහු පරාවර්තනය නිසා පිටතට එන්නේ ඉතා අඩුවෙනි.',
      'Eλ → W m⁻² nm⁻¹',
    ],
    [
      'Plot spectral emissive power against wavelength at fixed temperature. The curve rises from nearly zero to a maximum and falls slowly at long wavelengths. Mark the peak on the wavelength axis.',
      'නියත උෂ්ණත්වයේ වර්ණාවලි විමෝචක ජවය තරංග ආයාමය සමඟ වැඩි වී උපරිමයකින් පසු සෙමින් අඩු වේ.',
      'λ = λₘₐₓ',
    ],
    [
      'The hotter curve has a higher peak at a shorter wavelength. The shaded strip gives the contribution of a narrow wavelength band. Add all strips to get the total emission per unit area.',
      'උෂ්ණත්වය ඉහළ යන විට ශිඛරය ඉහළට හා කෙටි තරංග දෙසට යයි. තීරු වර්ගඵල එකතුවෙන් මුළු විමෝචනය ලැබේ.',
      'ΔE ≈ Eλ Δλ • E = ∫Eλ dλ',
    ],
    [
      'Plot total emission per unit area against the fourth power of absolute temperature. For a black body the slope of this straight line is the Stefan constant. Multiply by surface area for total power.',
      'කෘෂ්ණ වස්තුවක ඒකක වර්ගඵලයක ජවය නිරපේක්ෂ උෂ්ණත්වයේ හතරවන බලයට එරෙහිව ඇඳි විට අනුක්‍රමණය ස්ටෙෆාන් නියතයයි.',
      'E = σT⁴ • P = AσT⁴ • σ ≈ 5.67 × 10⁻⁸ W m⁻² K⁻⁴',
    ],
    [
      'Compare a real surface with a black body at the same temperature. Emissivity reduces the emitted power. Subtract radiation absorbed from the surroundings to obtain the net rate of cooling.',
      'සැබෑ පෘෂ්ඨයේ විමෝචකතාව සලකා විමෝචිත ජවයෙන් පරිසරයෙන් අවශෝෂිත ජවය අඩු කරන්න.',
      'Pₑ = εσAT⁴ • Pₙ = εσA(T⁴ − T₀⁴)',
    ],
    [
      'The peak wavelength is inversely proportional to absolute temperature. Plotting it against reciprocal temperature gives a straight line through the origin. Doubling the temperature halves the peak wavelength.',
      'වීන් නියමය අනුව නිරපේක්ෂ උෂ්ණත්වය දෙගුණ කළ විට උපරිමයට අදාළ තරංග ආයාමය අඩක් වේ.',
      'λₘT = b • b ≈ 2.90 × 10⁻³ m K',
    ],
    [
      'Classical theory predicts too much energy at short wavelengths. Planck proposed that energy is exchanged in whole packets. Each packet has energy proportional to its frequency.',
      'ප්ලාන්ක් අනුව ශක්තිය හුවමාරු වන්නේ සංඛ්‍යාතයට සමානුපාතික ශක්තියක් ඇති ක්වොන්ටා ලෙසය.',
      'Eₙ = nhf • n = 0, 1, 2, … • h = 6.626 × 10⁻³⁴ J s',
    ],
    [
      'A photon carries one quantum of light energy. Increasing the number of photons increases the energy delivered at fixed frequency. The quantum model explains why emission falls at short wavelengths.',
      'ෆෝටෝනයක් ආලෝක ශක්ති ක්වොන්ටමයකි. නියත සංඛ්‍යාතයකදී ෆෝටෝන ගණන සමඟ මුළු ශක්තිය වැඩි වේ.',
      'E = hf = hc/λ • P = Nhf/t',
    ],
    [
      'Light of sufficiently high frequency releases electrons from a metal surface. The minimum energy needed to remove one electron depends on the metal. Light below the threshold cannot eject electrons by single photon absorption.',
      'ලෝහයෙන් ඉලෙක්ට්‍රෝනයක් ඉවත් කිරීමට අවම ශක්තියක් අවශ්‍යය. එයින් දේහලීය සංඛ්‍යාතය තීරණය වේ.',
      'φ = hf₀ • λ₀ = c/f₀',
    ],
    [
      'Illuminate the cathode of an evacuated photocell. The collector receives the emitted electrons. Vary the voltage across the cell and measure the current with a sensitive ammeter.',
      'රික්ත ප්‍රකාශ කෝෂයේ කැතෝඩයට ආලෝකය යොදන්න. විමෝචිත ඉලෙක්ට්‍රෝන සංග්‍රහ කර විභවය වෙනස් කරමින් ධාරාව මනින්න.',
      'I = Ne/t',
    ],
    [
      'With positive collector voltage the current reaches saturation when all emitted electrons arrive. Reverse the voltage until even the fastest electrons turn back. The current then falls to zero.',
      'සියලු ඉලෙක්ට්‍රෝන ලැබුණු විට ධාරාව සන්තෘප්ත වේ. වේගවත්ම ඉලෙක්ට්‍රෝන ද නවත්වන පසු විභවයේදී ධාරාව ශූන්‍යය.',
      '½mvₘₐₓ² = eVₛ',
    ],
    [
      'At fixed frequency increasing intensity raises saturation current without changing the stopping voltage. Increasing frequency moves the stopping point to a larger reverse voltage. Different metals have different thresholds.',
      'තීව්‍රතාව වැඩි කළ විට සන්තෘප්ත ධාරාව වැඩි වේ. සංඛ්‍යාතය වැඩි කළ විට නැවතුම් විභවයේ විශාලත්වය වැඩි වේ.',
      'Iₛ ∝ intensity • Vₛ = (h/e)(f − f₀)',
    ],
    [
      'One electron absorbs the energy of one photon. Part of this energy frees the electron from the metal. Collisions inside the metal can further reduce the emerging kinetic energy.',
      'එක් ඉලෙක්ට්‍රෝනයක් එක් ෆෝටෝනයක් අවශෝෂණය කරයි. නික්මීමට හා අභ්‍යන්තර ගැටුම්වලට ශක්තිය වැය වේ.',
      'hf = φ + Kₘₐₓ',
    ],
    [
      'Plot maximum kinetic energy and stopping voltage separately against frequency. Both lines cut the frequency axis at the threshold. Their slopes differ by the elementary charge.',
      'උපරිම චාලක ශක්තිය හා නැවතුම් විභවය සංඛ්‍යාතයට එරෙහිව ඇඳි විට රේඛා දෙකම දේහලීය සංඛ්‍යාතයේදී අක්ෂය කපයි.',
      'Kₘₐₓ = hf − φ • Vₛ = hf/e − φ/e • f₀ = φ/h',
    ],
    [
      'Moving particles have a wavelength inversely proportional to momentum. For ordinary objects the wavelength is too small to observe. An electron can have a wavelength comparable to atomic spacing.',
      'ඩි බ්‍රොයි තරංග ආයාමය ගම්‍යතාවට ප්‍රතිලෝමව සමානුපාතිකය. ඉලෙක්ට්‍රෝනයකට එය පරමාණු අතර පරතරයට සම විය හැකිය.',
      'λ = h/p = h/(mv) • 2πr = nλ',
    ],
    [
      'Electrons diffracted by crystals produce interference patterns. The short wavelength of fast electrons permits finer detail in an electron microscope. Raising the accelerating voltage reduces the wavelength.',
      'ස්ඵටිකවලින් ඉලෙක්ට්‍රෝන විවර්තනය වේ. ත්වරණ විභවය වැඩි කළ විට තරංග ආයාමය අඩු වී අන්වීක්ෂයේ විභේදනය වැඩි වේ.',
      'K = eV • p = √(2meV) • λ = h/√(2meV)',
    ],
    [
      'In an evacuated X-ray tube a heated filament emits electrons. A large voltage accelerates them towards a metal target. Most of their energy heats the target so cooling is needed.',
      'රික්ත X කිරණ නළයේ සූත්‍රිකාවෙන් පිටවන ඉලෙක්ට්‍රෝන ඉලක්කයට ත්වරණය වේ. වැඩි ශක්තිය තාපය වන බැවින් සිසිලනය අවශ්‍යය.',
      'K = eV',
    ],
    [
      'An electron that loses all its kinetic energy in one collision produces the most energetic possible photon. This determines the shortest wavelength. Partial losses produce a continuous spectrum.',
      'එක ගැටුමකදී සියලු චාලක ශක්තිය ෆෝටෝනයට ලැබීමෙන් අවම තරංග ආයාමය ලැබේ. අර්ධ හානි නිසා අඛණ්ඩ වර්ණාවලියක් ලැබේ.',
      '½mv² = eV • hfₘₐₓ = eV • λₘᵢₙ = hc/(eV)',
    ],
    [
      'X-rays are uncharged electromagnetic waves. They travel in straight lines, ionise matter and darken photographic film. Dense materials absorb more strongly, producing contrast between bone and soft tissue.',
      'X කිරණ ආරෝපණ රහිත අයනීකාරක විද්‍යුත් චුම්බක තරංගය. අස්ථි හා මෘදු පටකවල අවශෝෂණය වෙනස්ය.',
      'c = fλ',
    ],
    [
      'X-ray absorption reveals cracks inside metal and differences in tissue density. Diffraction gives information about crystal spacing. The high energy of the photons can damage living cells.',
      'X කිරණ අවශෝෂණයෙන් ලෝහ පැළුම් ද විවර්තනයෙන් ස්ඵටික පරතර ද හඳුනාගත හැකිය. සජීව සෛල හානි විය හැකිය.',
    ],
    [
      'For a hot filament convert the diameter to metres before finding the radiating area. Equate electrical power to net radiation. Divide the emitted energy each second by the energy per photon to estimate the photon rate.',
      'සූත්‍රිකාවේ විද්‍යුත් ජවය ශුද්ධ විකිරණ ජවයට සමාන කරන්න. විමෝචිත ජවය ෆෝටෝන ශක්තියෙන් බෙදා විමෝචන ශීඝ්‍රතාව සොයන්න.',
      'A ≈ πdL • P = εσA(T⁴ − T₀⁴) • N/t = Pλ/(hc) • Δm/t = P/c²',
    ],
    [
      'Treat the Sun as a spherical emitter at about 6000 K. Spread its power over a larger sphere to find the intensity at a planet. A flat collector intercepts only its projected area.',
      'සූර්යයා 6000 K පමණ ගෝලීය විමෝචකයකි. ග්‍රහලෝකයේ දුරට අදාළ ගෝලයේ වර්ගඵලයෙන් ජවය බෙදන්න.',
      'P = 4πR²σT⁴ • λₘ ≈ 483 nm • P ≈ 3.74 × 10²⁶ W • P/c² ≈ 4.16 × 10⁹ kg s⁻¹ • I = P/(4πr²)',
    ],
    [
      'In the photocell example subtract the work function from the photon energy. Divide the balance in joules by the elementary charge to get the stopping voltage. Find the threshold separately from the work function.',
      'ෆෝටෝන ශක්තියෙන් කාර්ය ශ්‍රිතය අඩු කර ඉලෙක්ට්‍රෝන ආරෝපණයේ විශාලත්වයෙන් බෙදා නැවතුම් විභවය සොයන්න.',
      'φ = 0.5 eV = 8.0 × 10⁻²⁰ J • Kₘₐₓ = hc/λ − φ • Vₛ = Kₘₐₓ/e • f₀ = φ/h',
    ],
    [
      'Convert photon energy from joules to electronvolts by dividing by the charge of one electron. For the accelerated particle first find its momentum from the electrical energy gained and then its wavelength.',
      'ජූල් අගය මූලික ආරෝපණයෙන් බෙදා ඉලෙක්ට්‍රෝන වෝල්ට් ලබාගන්න. ත්වරණයෙන් ලැබෙන ශක්තියෙන් ගම්‍යතාව හා තරංග ආයාමය සොයන්න.',
      'E/eV ≈ 1240/(λ/nm) • ½mv² = eV • λ = h/√(2meV)',
    ],
    [
      'An unstable nucleus changes spontaneously. The decay time of a particular nucleus is unpredictable. Isotopes have the same proton number but different neutron numbers.',
      'අස්ථායී න්‍යෂ්ටියක් ස්වයංසිද්ධව ක්ෂය වේ. සමස්ථානිකවල ප්‍රෝටෝන ගණන සමාන නමුත් නියුට්‍රෝන ගණන වෙනස්ය.',
      'A = Z + N',
    ],
    [
      'An alpha particle contains two protons and two neutrons. The daughter loses four mass units and two units of nuclear charge. Balance both numbers on each side.',
      'ඇල්ෆා අංශුවේ ප්‍රෝටෝන දෙකක් හා නියුට්‍රෝන දෙකක් ඇත. ස්කන්ධ ක්‍රමාංකය හතරකින් හා පරමාණුක ක්‍රමාංකය දෙකකින් අඩු වේ.',
      '²³⁸₉₂U → ²³⁴₉₀Th + ⁴₂He',
    ],
    [
      'In beta minus decay a neutron changes into a proton. Positron emission reverses the change. The mass number remains constant and the atomic number changes by one.',
      'බීටා ඍණ ක්ෂයේදී නියුට්‍රෝනයක් ප්‍රෝටෝනයක් වේ. පොසිට්‍රෝන විමෝචනයේදී ප්‍රතිවිරුද්ධ වෙනස වේ. ස්කන්ධ ක්‍රමාංකය නියතය.',
      'n → p + e⁻ + ν̅ₑ • p → n + e⁺ + νₑ',
    ],
    [
      'Gamma emission removes excitation energy without changing the nuclide. In a magnetic field alpha and beta particles bend in opposite directions. Gamma rays pass straight through.',
      'ගැමා විමෝචනයෙන් උත්තේජන ශක්තිය අඩු වේ. චුම්බක ක්ෂේත්‍රයේ ඇල්ෆා හා බීටා ඍණ ප්‍රතිවිරුද්ධව නැමේ. ගැමා නොනැමේ.',
      'X* → X + γ • r = p/(|q|B)',
    ],
    [
      'Each nucleus has a constant probability of decay per unit time. Integrate the rate equation and set the surviving fraction equal to one half to find the half-life.',
      'ඒකක කාලයක ක්ෂය සම්භාවිතාව නියතය. වේග සමීකරණය අනුකලනය කර ඉතිරි භාගය අඩක් වූ විට අර්ධ ආයු කාලය සොයන්න.',
      'dN/dt = −λN • ln(N/N₀) = −λt • T½ = 0.693/λ',
    ],
    [
      'Plot the number of parent nuclei falling and stable daughter nuclei increasing. The curves cross after one half-life if initially there are no daughters. Activity halves at the same rate.',
      'මුලදී දුහිතෘ න්‍යෂ්ටි නැති විට අර්ධ ආයු කාලයකින් මව් හා ස්ථායී දුහිතෘ න්‍යෂ්ටි ගණන් සමාන වේ. සක්‍රියතාව ද අඩක් වේ.',
      'N = N₀2^(−t/T½) • Nᵈ = N₀ − N • A = −dN/dt = λN',
    ],
    [
      'In a Geiger–Müller tube radiation enters through a thin window and ionises the gas. Electrons accelerate towards the central wire and produce an avalanche. The circuit counts the resulting pulse.',
      'ගයිගර් මුලර් නළයේ වායුව අයනීකරණය වේ. මධ්‍ය කම්බිය දෙසට ත්වරණය වන ඉලෙක්ට්‍රෝන ගුණනය වී ගණන් කළ හැකි ස්පන්දයක් ලැබේ.',
      'R = n/t',
    ],
    [
      'Subtract the background count rate before comparing activities. Nuclear reactions conserve electric charge and nucleon number. A small loss of rest mass releases a large amount of energy.',
      'පසුබිම් ගණන අඩු කර සක්‍රියතා සසඳන්න. න්‍යෂ්ටික ප්‍රතික්‍රියාවල ආරෝපණය හා නියුක්ලියෝන ගණන සංරක්ෂණය වේ.',
      'A = λN • 1 Bq = 1 s⁻¹ • ΔE = Δmc²',
    ],
    [
      'Locate the stopping voltage and the saturation plateau on the current curve. Parallel graphs of stopping voltage against frequency represent different metals. Use the intercepts to compare work functions.',
      'ධාරා වක්‍රයේ නැවතුම් විභවය හා සන්තෘප්ත කොටස සොයන්න. සමාන්තර විභව සංඛ්‍යාත රේඛාවල අන්තඃඛණ්ඩවලින් කාර්ය ශ්‍රිත සසඳන්න.',
      'ΔVₛ/Δf = h/e • φ = hf₀',
    ],
    [
      'Two beams of the same frequency can give different saturation currents but the same stopping voltage. For light of wavelength 500 nm compare the photon energy with the work function.',
      'එකම සංඛ්‍යාතයට නැවතුම් විභවය සමානය. 500 nm ෆෝටෝනයේ ශක්තිය ලෝහයේ කාර්ය ශ්‍රිතය සමඟ සසඳන්න.',
      'E = 1240/500 = 2.48 eV • Kₘₐₓ = 2.48 − 2.30 = 0.18 eV • Vₛ = 0.18 V',
    ],
    [
      'Find total power from the temperature and radius of a spherical source. A distant sphere intercepts radiation across a disc but emits over its entire surface.',
      'ගෝලයකට විකිරණ ලැබෙන ඵලදායී වර්ගඵලය තැටියක වර්ගඵලයයි. විමෝචනය මුළු ගෝල පෘෂ්ඨයෙන්ම සිදු වේ.',
      'P = 4πR²σT⁴ • I = P/(4πr²) • Iπa² = 4πa²σT⁴',
    ],
    [
      'Convert wavelength to photon energy and compare it with the escape energy. If the photon energy is smaller there is no emission. At threshold the fastest electron has zero kinetic energy.',
      'ෆෝටෝන ශක්තිය කාර්ය ශ්‍රිතයට අඩු නම් විමෝචනය සිදු නොවේ. සමාන විට උපරිම චාලක ශක්තිය ශූන්‍යය.',
      'λ₀ = hc/φ • Kₘₐₓ = hc/λ − φ',
    ],
    [
      'When a stationary atom absorbs a photon it gains the photon momentum. The recoil uses only a small fraction of the available energy. The balance raises the internal energy.',
      'නිශ්චල පරමාණුව ෆෝටෝනයේ ගම්‍යතාව ලබා ගනී. කුඩා ප්‍රතික්ෂේප ශක්තිය හැර ඉතිරිය අභ්‍යන්තර ශක්තිය වැඩි කරයි.',
      'p = E/c ≈ 3.01 × 10⁻²⁴ kg m s⁻¹ • v = p/M ≈ 45.7 m s⁻¹ • K = p²/(2M) ≈ 6.88 × 10⁻²³ J • K/E ≈ 7.61 × 10⁻⁸',
    ],
    [
      'Balance the neutron and proton numbers in the decay equations. For the radiation calculation convert five minutes to seconds and divide the energy from a five watt source by the energy of a single photon.',
      'ක්ෂය සමීකරණ තුලනය කරන්න. 5 W ප්‍රභවයක තත්පර 300ක ශක්තිය එක් ෆෝටෝනයක ශක්තියෙන් බෙදන්න.',
      't = 300 s • E = 5 × 300 = 1500 J • N = Eλ/(hc) ≈ 5.28 × 10²¹',
    ],
    [
      'The shaded area under the spectral curve represents energy emitted per unit area per second. At 2900 K the maximum lies in the infrared. A photon at that peak has a definite frequency and energy.',
      'වර්ණාවලි වක්‍රය යට වර්ගඵලය ඒකක වර්ගඵලයකින් නිකුත් වන ජවයයි. 2900 K දී ශිඛරය අධෝරක්ත කලාපයේය.',
      'λₘ = 2.90 × 10⁻³/2900 = 10⁻⁶ m • f = c/λₘ • E = hf',
    ],
    [
      'At a metal surface some light is reflected and some penetrates the metal. An electron excited below the surface may lose energy in collisions before it escapes.',
      'ආලෝකයෙන් කොටසක් පරාවර්තනය වේ. ලෝහය තුළ උත්තේජිත ඉලෙක්ට්‍රෝනයකට පිටවීමට පෙර ගැටුම් නිසා ශක්තිය අහිමි විය හැකිය.',
      'K ≤ hf − φ',
    ],
    [
      'The work function is the minimum energy required to remove a surface electron. Convert electronvolts to joules before using the electron mass in kilograms to find the maximum speed.',
      'පෘෂ්ඨ ඉලෙක්ට්‍රෝනයක් ඉවත් කිරීමට අවශ්‍ය අවම ශක්තිය කාර්ය ශ්‍රිතයයි. උපරිම වේගය සෙවීමට ශක්තිය ජූල්වලට හරවන්න.',
      '1 eV = 1.602 × 10⁻¹⁹ J • vₘₐₓ = √(2Kₘₐₓ/mₑ)',
    ],
    [
      'Shorter wavelengths deliver more energy per photon. At fixed frequency a brighter beam delivers more photons every second. These changes affect electron speed and electron number differently.',
      'කෙටි තරංගයක එක් ෆෝටෝනයේ ශක්තිය වැඩිය. නියත සංඛ්‍යාතයට තීව්‍රතාව වැඩි කළ විට තත්පරයක ෆෝටෝන ගණන වැඩි වේ.',
      'E = hf = hc/λ • N/t = P/(hf)',
    ],
    [
      'At the threshold, a surface electron can just escape with no kinetic energy. A beam below the threshold frequency cannot cause single photon emission even when made brighter.',
      'දේහලීය සංඛ්‍යාතයට පහළින් තීව්‍රතාව වැඩි කළ ද එක් ෆෝටෝනයකින් ඉලෙක්ට්‍රෝනයක් මුදා හැරිය නොහැකිය.',
      'hf₀ = φ • Kₘₐₓ = 0',
    ],
    [
      'Deduct the escape energy before calculating the speed. To find the longest wavelength that can release an electron divide the product of the Planck constant and the speed of light by the work function.',
      'වේගය සෙවීමට කාර්ය ශ්‍රිතය අඩු කරන්න. උපරිම තරංග ආයාමය සඳහා ප්ලාන්ක් නියතය හා ආලෝක වේගයේ ගුණිතය කාර්ය ශ්‍රිතයෙන් බෙදන්න.',
      'λ₀ = hc/φ • vₘₐₓ = √[2(hc/λ − φ)/mₑ]',
    ],
    [
      'Use a vacuum photocell with a photosensitive cathode and a collecting anode. Connect the microammeter in series and the voltmeter across the electrodes. A sliding contact controls the potential difference.',
      'ප්‍රකාශ කෝෂයට මයික්‍රෝ ඇමීටරය ශ්‍රේණිගතව හා වෝල්ට්මීටරය සමාන්තරව යොදන්න. සර්පණ ස්පර්ශයෙන් විභවය වෙනස් කරන්න.',
    ],
    [
      'Reverse the field so that electrons lose kinetic energy while approaching the anode. Increase the reverse voltage until the ammeter reads zero. Record its magnitude for each frequency.',
      'ඇනෝඩයට එන ඉලෙක්ට්‍රෝන මන්දනයට ක්ෂේත්‍රය හරවන්න. ධාරාව ශූන්‍ය වන පසු විභවය එක් එක් සංඛ්‍යාතයට සටහන් කරන්න.',
      'eVₛ = ½mₑvₘₐₓ²',
    ],
    [
      'Read the negative voltage intercept as the stopping point. A current flows even at zero voltage because some electrons already move towards the collector. At the plateau every available electron is collected.',
      'ශූන්‍ය විභවයේදීත් ඇතැම් ඉලෙක්ට්‍රෝන ඇනෝඩයට ළඟා වේ. සන්තෘප්තියේදී සියල්ල ලැබේ. ඍණ විභව අන්තඃඛණ්ඩය නැවතුම් ලක්ෂ්‍යයයි.',
      'Iₛ = Ne/t',
    ],
    [
      'Use two widely separated points on the straight part of the graph to measure its slope. Multiplying the voltage slope by the electron charge gives the Planck constant. The vertical intercept determines the work function.',
      'දුරස්ථ ලක්ෂ්‍ය දෙකකින් ගත් විභව ප්‍රස්තාරයේ අනුක්‍රමණය මූලික ආරෝපණයෙන් ගුණ කළ විට ප්ලාන්ක් නියතය ලැබේ.',
      'Kₘₐₓ = hf − φ • Vₛ = (h/e)f − φ/e • h = eΔVₛ/Δf',
    ],
    [
      'Interference and diffraction reveal the wave properties of light. Localised absorption reveals energy packets. Electron diffraction shows that material particles also exhibit wave behaviour.',
      'නිරෝධනය හා විවර්තනය තරංග ස්වභාවයත් ප්‍රාදේශීය අවශෝෂණය අංශු ස්වභාවයත් පෙන්වයි. ඉලෙක්ට්‍රෝන ද විවර්තනය වේ.',
      'p = h/λ • Eᵧ = pc',
    ],
    [
      'On a graph of wavelength against momentum the curve falls as momentum increases. In the X-ray tube the filament current controls electron supply and the high voltage controls electron energy.',
      'ගම්‍යතාව වැඩි වන විට තරංග ආයාමය අඩු වේ. X කිරණ නළයේ සූත්‍රිකා ධාරාව ඉලෙක්ට්‍රෝන සැපයුම පාලනය කරයි.',
      'λ = h/(mv) • λ = h/√(2mₑeV)',
    ],
    [
      'Rapid deceleration of electrons in the target produces X-rays. A material with a high melting point tolerates intense heating. A large metal support conducts heat away from the impact region.',
      'ඉලක්කයේ ඉලෙක්ට්‍රෝන ශීඝ්‍ර මන්දනයෙන් X කිරණ ලැබේ. ඉහළ ද්‍රවාංකයක් හා හොඳ තාප සන්නයනයක් අවශ්‍යය.',
    ],
    [
      'The high voltage sets the maximum energy per photon. Increasing tube current increases the number of electrons reaching the target each second without changing the short wavelength limit.',
      'උපරිම ෆෝටෝන ශක්තිය ත්වරණ විභවයෙන් තීරණය වේ. නළ ධාරාව වැඩි කළ ද අවම තරංග ආයාමය වෙනස් නොවේ.',
      'eV = hfₘₐₓ • N/t = I/e • λₘᵢₙ = hc/(eV)',
    ],
    [
      'Compare ultraviolet, visible and infrared light in order of increasing wavelength. At a fixed radiant power the shorter wavelength beam supplies fewer photons each second. Electron and photon wavelengths can be compared through momentum.',
      'පාරජම්බුල, දෘශ්‍ය හා අධෝරක්ත පිළිවෙළට තරංග ආයාමය වැඩි වේ. එකම ජවයට කෙටි තරංගවල ෆෝටෝන ශීඝ්‍රතාව අඩුය.',
      'λᵤᵥ < λᵥᵢₛ < λᵢᵣ • f = E/h • p = h/λ',
    ],
  ],
  'mechanics-2': [
    [
      'The second mechanics book has an arched bridge on its cover. Its first lesson on mass starts on page 3.',
      'ආරුක්කු පාලමක් දැක්වෙන දෙවන යාන්ත්‍ර විද්‍යා පොතේ කවරයයි.',
    ],
    [
      'The title page identifies the mechanics notebook. The sequence begins with gravitational mass, inertial mass and the measurement of inertia.',
      'නාම පිටුවෙන් පසු ගුරුත්වජ ස්කන්ධය පිළිබඳ පාඩම ඇරඹේ.',
    ],
    [
      'Gravitational attraction is proportional to both masses. At one location the ratio of weights equals the ratio of gravitational masses.',
      'ගුරුත්වාකර්ෂණය ස්කන්ධ දෙකේ ගුණිතයට සමානුපාතිකය. එකම ස්ථානයේ බර අනුපාතය ස්කන්ධ අනුපාතයයි.',
      'F = Gm₁m₂/r² • W = mg • W₁/W₂ = m₁/m₂',
    ],
    [
      'Inertial mass measures resistance to acceleration. Subject two bodies to the same resultant force and compare their accelerations.',
      'අවස්ථිතික ස්කන්ධය ත්වරණයට දක්වන ප්‍රතිරෝධය මනී. එකම බලයට වැඩි ස්කන්ධයේ ත්වරණය අඩුය.',
      'F = m₁a₁ = m₂a₂ • m₁/m₂ = a₂/a₁',
    ],
    [
      'Clamp the inertia balance and time twenty horizontal oscillations for each known load. Plot squared period against mass to read an unknown load.',
      'අවස්ථිති තුලාවේ දන්නා භාර සඳහා තිරස් දෝලන විස්සක් කාලනය කර ආවර්ත කාලයේ වර්ගය ප්‍රස්තාරගත කරන්න.',
      'T = t₂₀/20 • T² = 4π²(m + m₀)/k',
    ],
    [
      'Momentum is a vector in the direction of velocity. The gradient of a momentum against velocity graph gives the mass.',
      'ගම්‍යතාව ප්‍රවේග දිශාවේ දෛශිකයකි. ප්‍රවේගයට එරෙහි ගම්‍යතා ප්‍රස්තාරයේ අනුක්‍රමණය ස්කන්ධයයි.',
      'p = mv • kg m s⁻¹',
    ],
    [
      'Newton’s first law applies in an inertial frame. Zero resultant force maintains rest or uniform motion in a straight line.',
      'නිව්ටන් පළමු නියමය අනුව සම්ප්‍රයුක්ත බලය ශූන්‍ය නම් නිශ්චලතාව හෝ ඒකාකාර සරල රේඛීය චලිතය පවතී.',
      'ΣF = 0 ⇒ Δp = 0',
    ],
    [
      'Newton’s second law relates the resultant force to the rate of change of momentum. For a finite interval use the average force.',
      'දෙවන නියමය අනුව සම්ප්‍රයුක්ත බලය ගම්‍යතා වෙනස්වීමේ සීඝ්‍රතාවයි.',
      'F̄ = (mv − mu)/Δt',
    ],
    [
      'For fixed mass the momentum law reduces to mass times acceleration. One newton gives one kilogram an acceleration of one metre per second squared.',
      'ස්කන්ධය නියත විට බලය ස්කන්ධයේ හා ත්වරණයේ ගුණිතයයි.',
      'F = ma • 1 N = 1 kg m s⁻²',
    ],
    [
      'Read force from the slope of a momentum against time graph. Horizontal, rising and falling lines give zero, positive and negative force respectively.',
      'ගම්‍යතා කාල ප්‍රස්තාරයේ අනුක්‍රමණයෙන් බලය ලැබේ. තිරස් කොටසේ බලය ශූන්‍යය.',
      'F = dp/dt',
    ],
    [
      'Translate each segment of a momentum graph into a force graph. The signed area under the force graph recovers the momentum change.',
      'එක් එක් අනුක්‍රමණයෙන් බල ප්‍රස්තාරය අඳින්න. එහි ලකුණු සහිත වර්ගඵලය ගම්‍යතා වෙනසයි.',
      'Δp = ∫F dt • 4 N × 3 s = 12 N s',
    ],
    [
      'Observers in relatively moving vehicles describe different velocities. A rotating frame changes direction continuously and is an accelerating reference frame.',
      'සාපේක්ෂව චලනය වන රථ දෙකක නිරීක්ෂකයන්ට එකම වස්තුවේ ප්‍රවේග වෙනස්ව පෙනේ.',
    ],
    [
      'Newton’s third law connects two forces from the same interaction. They act simultaneously on different bodies along the same line.',
      'නිව්ටන් තෙවන නියමයේ සමාන හා ප්‍රතිවිරුද්ධ බල යුගලය එකවර වෙනස් වස්තු දෙකක් මත ක්‍රියා කරයි.',
      'F₁₂ = −F₂₁',
    ],
    [
      'For a block on a table pair the upward support with the downward push on the table. Pair the weight with the block’s attraction on Earth.',
      'මේසයේ උඩුකුරු ප්‍රතික්‍රියාවට යුගල බලය වන්නේ කුට්ටිය මේසයට යොදන පහළ බලයයි.',
    ],
    [
      'During contact between two balls their forces have equal magnitudes at each instant. Their accelerations differ when the masses differ.',
      'ගෝල ගැටෙන විට අන්‍යෝන්‍ය බල සමාන වුවත් ස්කන්ධ වෙනස් නම් ත්වරණ විශාලත්ව වෙනස් වේ.',
      'm₁a₁ = −m₂a₂',
    ],
    [
      'The time integral of force is impulse. Divide the area of a triangular pulse by its duration to obtain the average force.',
      'බල කාල වක්‍රය යට වර්ගඵලය ආවේගයයි. ත්‍රිකෝණයේ වර්ගඵලය කාලයෙන් බෙදා මධ්‍යන්‍ය බලය ගන්න.',
      'J = Δp • J = ½FₘₐₓΔt',
    ],
    [
      'For equal starting momenta compare the slopes produced by a horizontal force and its inclined counterpart. Internal impulses cancel in the two body system.',
      'මුල් ගම්‍යතා සමාන විට තිරස් බලය හා ආනත බලයේ තිරස් සංරචකය නිසා ඇති අනුක්‍රමණ සසඳන්න.',
      'Δpₓ = F cos θ Δt',
    ],
    [
      'An isolated pair has the same total momentum before and after interaction. For separation from rest the two momenta are opposite.',
      'හුදෙකලා පද්ධතියක මුළු ගම්‍යතාව සංස්ථිතිකය. නිශ්චලව සිට වෙන්වන කොටස්වල ගම්‍යතා සමාන හා ප්‍රතිවිරුද්ධය.',
      'm₁u₁ + m₂u₂ = m₁v₁ + m₂v₂ • v₂ = −m₁v₁/m₂',
    ],
    [
      'Calculate recoil by taking the forward direction of the projectile as positive. Convert the small projectile mass to kilograms before calculating the opposing speed.',
      'ප්‍රක්ෂිප්තයේ දිශාව ධන ලෙස ගෙන ස්කන්ධ කිලෝග්‍රෑම්වලට හරවා ප්‍රතික්ෂේප ප්‍රවේගය සොයන්න.',
      'MV = −mu',
    ],
    [
      'When a person moves inside a freely moving trolley the trolley recoils. Distinguish the walking speed relative to the trolley from speed relative to the ground.',
      'නිදහස් ට්‍රොලියක පුද්ගලයා ඇවිදින විට ට්‍රොලිය ආපසු යයි. ට්‍රොලියට හා බිමට සාපේක්ෂ ප්‍රවේග වෙන් කරන්න.',
      'm(v − V) = MV',
    ],
    [
      'On rebounding from a wall the normal velocity reverses. Subtracting the incoming momentum therefore adds the two speed magnitudes.',
      'බිත්තියෙන් ආපසු පැමිණීමේදී ලම්බ ප්‍රවේගයේ ලකුණ මාරු වන බැවින් ලම්බ ගම්‍යතා විශාලත්ව එකතු වේ.',
      'J = m(v + u) • F̄ = J/Δt',
    ],
    [
      'A right angle turn at constant speed gives perpendicular initial and final momenta. For a smooth inclined wall only the normal momentum changes.',
      'වේගය නියතව සෘජු කෝණයකින් හැරෙන විට මුල් හා අවසන් ගම්‍යතා අන්‍යෝන්‍යව ලම්බය.',
      'abs(Δp) = √2 mv • Jₙ = 2mvₙ',
    ],
    [
      'For motion around a semicircle the final velocity is opposite to the initial velocity. Use the vector change over the travel time to find the average force.',
      'අර්ධ වෘත්තයක් පසු කළ විට අවසන් ප්‍රවේගය මුල් ප්‍රවේගයට විරුද්ධය. දෛශික වෙනස ගන්න.',
      'abs(Δp) = 2mv',
    ],
    [
      'Two bodies moving together after impact share one final velocity. An impulse in the opposite direction can stop or reverse an initially moving body.',
      'ගැටුමෙන් පසු එකට යන වස්තු දෙකට පොදු ප්‍රවේගයකි. විරුද්ධ ආවේගය ගම්‍යතාව අඩු කරයි.',
      'v = (m₁u₁ + m₂u₂)/(m₁ + m₂)',
    ],
    [
      'Use the resultant horizontal force for acceleration. For an inclined pull resolve the horizontal component before dividing by mass.',
      'ආනත ඇදීමේ තිරස් සංරචකය ගෙන ශුද්ධ තිරස් බලයෙන් ත්වරණය සොයන්න.',
      'a = F cos θ/m',
    ],
    [
      'An upward component of the pull reduces the support force. A downward push increases it. For vertical acceleration the forces no longer balance.',
      'ඉහළට ඇදීමෙන් අභිලම්බ ප්‍රතික්‍රියාව අඩු වේ. පහළට තල්ලු කිරීමෙන් එය වැඩි වේ.',
      'R = mg − F sin θ • T − mg = ma',
    ],
    [
      'Choose axes along and perpendicular to an incline. The component of weight down the slope causes acceleration on a smooth surface.',
      'ආනත තලයට සමාන්තර හා ලම්බ අක්ෂ ගන්න. පහළ බර සංරචකයෙන් තලය දිගේ ත්වරණය ලැබේ.',
      'R = mg cos α • ma = F − mg sin α',
    ],
    [
      'For a person suspended from a rope the tension depends on acceleration. Upward acceleration requires tension greater than weight even while descending.',
      'කඹයක එල්ලුණු අයෙකු ඉහළට ත්වරණය වන විට ආතතිය බරට වඩා වැඩිය.',
      'T = m(g + a) • T = m(g − a)',
    ],
    [
      'A scale in a lift measures the normal reaction. Use the direction of acceleration to decide whether the reading exceeds or falls below the true weight.',
      'විදුලි සෝපානයේ තරාදිය මනින්නේ අභිලම්බ ප්‍රතික්‍රියාවයි. දෘශ්‍ය බර ත්වරණ දිශාව අනුව වෙනස් වේ.',
      'R − mg = ma',
    ],
    [
      'During free fall the lift and passenger accelerate together under gravity. Both the floor reaction and the tension in a freely falling suspension vanish.',
      'නිදහස් වැටීමේදී සෝපානය හා මගියා එකම ත්වරණයෙන් වැටෙන බැවින් දෘශ්‍ය බර ශූන්‍යය.',
      'a↓ = g ⇒ R = 0',
    ],
    [
      'A horizontally accelerating cabin pushes a block through its side wall. The floor supports the weight while the wall supplies the horizontal force.',
      'තිරස්ව ත්වරණය වන කුටියේ පැති බිත්තිය කුට්ටිය ත්වරණය කරයි. පතුල බර දරයි.',
      'Rₓ = ma • Rᵧ = mg',
    ],
    [
      'If a block is held against an accelerating vertical wall, static friction must support it. The required normal force increases as the friction coefficient decreases.',
      'ත්වරණය වන සිරස් බිත්තියකට තද වූ කුට්ටිය නොවැටීමට ස්ථිතික ඝර්ෂණය බර තුලනය කළ යුතුය.',
      'μma ≥ mg',
    ],
    [
      'Treat two touching blocks as one body to find their common acceleration. Isolate the block away from the applied force to find the contact force.',
      'ස්පර්ශ වන කුට්ටි දෙක එක්ව ගෙන පොදු ත්වරණයත් එකක් වෙනම ගෙන ස්පර්ශ බලයත් සොයන්න.',
      'a = F/(m₁ + m₂) • C = m₂a',
    ],
    [
      'On an incline subtract both downhill weight components from the applied force. Calculate the contact force from the equation for one block.',
      'ආනත තලය දිගේ යෙදූ ඉහළ බලයෙන් කුට්ටි දෙකේ පහළ බර සංරචක අඩු කරන්න.',
      'a = F/(m₁ + m₂) − g sin θ',
    ],
    [
      'Two blocks linked by a light spring exert equal and opposite forces on each other. Find the extension from the force needed to accelerate the trailing block.',
      'සැහැල්ලු දුන්නකින් බැඳි කුට්ටි දෙකට සමාන හා විරුද්ධ බල ලැබේ. දුනු නියතයෙන් විතතිය සොයන්න.',
      'kx = m₂a',
    ],
    [
      'For vertically connected masses use the total mass to find acceleration and the lower mass to find the connecting tension.',
      'සිරස්ව බැඳි ස්කන්ධවල එකතුවෙන් ත්වරණයත් පහළ ස්කන්ධයේ චලිතයෙන් ආතතියත් සොයන්න.',
      'F − (m₁ + m₂)g = (m₁ + m₂)a • T = m₂(g + a)',
    ],
    [
      'A lower string supports only the mass below it. The upper string supports and accelerates both masses, so the two tensions differ.',
      'පහළ තන්තුව එයට පහළ ස්කන්ධය පමණක් දරයි. ඉහළ තන්තුව ස්කන්ධ දෙකම ත්වරණය කරයි.',
    ],
    [
      'A suspended bob in an accelerating carriage tilts opposite the acceleration. Its tension has a horizontal accelerating component and a vertical supporting component.',
      'ත්වරණය වන රථයේ එල්ලූ ගෝලය ත්වරණයට විරුද්ධව ඇල වේ. ආතතියේ සිරස් සංරචකය බර තුලනය කරයි.',
      'T sin θ = ma • T cos θ = mg',
    ],
    [
      'For bodies connected by an inextensible string over a fixed pulley the accelerations have equal magnitudes. Choose the positive direction separately along each path.',
      'ස්ථිර කප්පියක් මතින් යන අවිතන්‍ය තන්තුවක දෙකෙළවර ත්වරණ විශාලත්ව සමානය.',
    ],
    [
      'In an ideal fixed pulley the two hanging masses share one tension. The heavier mass moves down while the lighter mass moves up.',
      'පරිපූර්ණ ස්ථිර කප්පියේ දෙපස ආතති සමානය. වැඩි ස්කන්ධය පහළට යයි.',
      'Mg − T = Ma • T − mg = ma',
    ],
    [
      'Add the two hanging mass equations to eliminate tension. Substitute the acceleration back to find the common tension.',
      'එල්ලෙන ස්කන්ධ දෙකේ සමීකරණ එකතු කර ආතතිය ඉවත් කරන්න. ලැබෙන ත්වරණය නැවත ආදේශ කරන්න.',
      'a = g(M − m)/(M + m) • T = 2Mmg/(M + m)',
    ],
    [
      'The support of a pulley carries the vector sum of the rope pulls. For parallel strands the load is twice the tension. For inclined strands resolve the forces.',
      'කප්පියේ ආධාරකයට කඹ බලවල දෛශික එකතුව ලැබේ. සමාන්තරව පහළට ඇදෙන විට බල එකතු වේ.',
    ],
    [
      'A hanging mass pulls another mass along a smooth table. Tension accelerates the horizontal mass and reduces the acceleration of the falling one.',
      'එල්ලෙන භාරයෙන් සුමට මේසයක කුට්ටිය ඇදෙයි. කුට්ටියේ තිරස් ත්වරණය ඇති කරන්නේ ආතතියයි.',
      'T = m₁a • m₂g − T = m₂a • a = m₂g/(m₁ + m₂)',
    ],
    [
      'A central block joined to unequal hanging masses has two distinct tensions. Subtract the hanging weights to find the driving force on all three.',
      'දෙපස අසමාන භාර සහිත මැද කුට්ටියට ආතති දෙකකි. බර වෙනසින් පද්ධතියේ ත්වරණය සොයන්න.',
      'a = (m₃ − m₁)g/(m₁ + m₂ + m₃)',
    ],
    [
      'Compare the hanging weight with the downslope component of the other weight. The sign of their difference determines the direction of acceleration.',
      'එල්ලෙන බර හා තලය දිගේ පහළ බර සංරචකය සසඳා චලිත දිශාව තෝරන්න.',
      'F = Mg − mg sin θ • a = F/(M + m)',
    ],
    [
      'A movable pulley is supported by two strands. A displacement of the pulley changes both lengths, so the free end moves twice as far.',
      'චල කප්පියක් තන්තු කොටස් දෙකකින් දරයි. කප්පිය ගමන් කළ විට කොටස් දෙකේම දිග වෙනස් වේ.',
      '2T − Mg = Ma • vₑ = 2vₚ',
    ],
    [
      'For the compound pulley label every supporting strand. Use constant total string length to relate the different accelerations before eliminating tensions.',
      'සංයුක්ත කප්පියේ ආධාරක තන්තු ලකුණු කර නියත මුළු දිගෙන් ත්වරණ අතර සම්බන්ධය ගන්න.',
    ],
    [
      'A spring balance reads the tension in its spring. Compare a pull against a fixed support with equal pulls applied to the two ends.',
      'දුනු තරාදිය කියවන්නේ දුන්නේ ආතතියයි. සමාන විරුද්ධ ඇදීම් දෙකෙන් එකක අගය පාඨය වේ.',
    ],
    [
      'Tension changes along a massive accelerating rope. Cut the rope at the point of interest and calculate the force accelerating the portion beyond the cut.',
      'ස්කන්ධය ඇති කඹයක් ත්වරණය වන විට ආතතිය වෙනස් වේ. තෝරාගත් ස්ථානයෙන් එක පැත්තක් වෙන් කර සලකන්න.',
      'λ = M/L • T = λxa',
    ],
    [
      'For a vertical uniform rope the tension increases from the free end upwards. At rest it equals the weight below the chosen point.',
      'සිරස් ඒකාකාර කඹයක ආතතිය ඉහළට වැඩි වේ. නිශ්චල විට එය පහළ කොටසේ බරයි.',
      'T = λxg • Tₘₐₓ = Mg',
    ],
    [
      'A continuous stream transfers momentum every second. Count the mass passing the cross section in one second before evaluating the force.',
      'අඛණ්ඩ ප්‍රවාහයක තත්පරයට හරස්කඩ පසු කරන ස්කන්ධය හා ප්‍රවේග වෙනසින් බලය සොයන්න.',
      'ṁ = ρAv • F = ṁΔv',
    ],
    [
      'A stream brought to rest transfers its incident momentum to the target. Complete reversal at unchanged speed doubles the force.',
      'නැවතෙන ධාරාව සිය ගම්‍යතාව තහඩුවට දෙයි. එකම වේගයෙන් ආපසු හැරුණහොත් බලය දෙගුණ වේ.',
      'F = ρAv² • Fᵣ = 2ρAv²',
    ],
    [
      'At fixed jet area doubling speed quadruples the force on a stationary plate. The graph of force against speed is parabolic.',
      'නියත හරස්කඩකින් එන ජල ධාරාවේ වේගය දෙගුණ කළ විට නිශ්චල තහඩුව මත බලය සිව්ගුණ වේ.',
      'F/v² = ρA',
    ],
    [
      'For material landing on a moving trolley include the incoming horizontal momentum. With no external horizontal force the final momentum equals the combined initial momentum.',
      'ට්‍රොලියට වැටෙන ද්‍රව්‍යයේ මුල් තිරස් ගම්‍යතාවත් මුළු ගම්‍යතාවට ඇතුළත් කරන්න.',
      'Mv + mu = (M + m)V',
    ],
    [
      'Convert a piecewise velocity graph into a force graph by multiplying each slope by mass. A constant velocity interval corresponds to zero net force.',
      'ප්‍රවේග කාල ප්‍රස්තාරයේ එක් එක් අනුක්‍රමණය ස්කන්ධයෙන් ගුණ කර බල ප්‍රස්තාරය අඳින්න.',
      'F = mΔv/Δt',
    ],
    [
      'Add rectangular and triangular areas with signs on the force graph. The net area divided by mass is the change in velocity.',
      'බල ප්‍රස්තාරයේ සෘජුකෝණ හා ත්‍රිකෝණ වර්ගඵල ලකුණු සහිතව එකතු කර ස්කන්ධයෙන් බෙදා ප්‍රවේග වෙනස ගන්න.',
      'J = ΣFΔt • J△ = ½FₘₐₓΔt • Δv = J/m',
    ],
    [
      'For a force increasing uniformly and then remaining constant, add the trapezium and rectangle under the graph. Include the initial momentum.',
      'ඒකාකාරව වැඩි වී පසුව නියත වන බලයේ ආවේගය සඳහා ත්‍රපීසියමේ හා සෘජුකෝණයේ වර්ගඵල එක් කරන්න.',
      'mv = mu + ½(F₁ + F₂)t₁ + F₂t₂',
    ],
    [
      'When the force is inclined use only its horizontal impulse for horizontal motion. In the second graph subtract the area below the axis.',
      'බලය ආනත විට තිරස් ගම්‍යතා වෙනසට ආවේගයේ තිරස් සංරචකය පමණක් ගන්න.',
      'mΔvₓ = cos θ ∫F dt',
    ],
    [
      'A ball hits the floor with downward speed and leaves with upward speed. Include weight when calculating the mean reaction during contact.',
      'බිම ගැටී ඉහළට එන බෝලයේ ප්‍රවේග ලකුණු මාරු වේ. ස්පර්ශ බලය සෙවීමේදී බරත් ගන්න.',
      '(R̄ − mg)Δt = m(v + u)',
    ],
    [
      'Distinguish elastic and inelastic collisions by comparing kinetic energies. Total momentum is conserved for both when the external impulse is negligible.',
      'ගැටුමට පෙර හා පසු චාලක ශක්ති සමාන නම් ගැටුම ප්‍රත්‍යාස්ථය. හුදෙකලා ගැටුමක මුළු ගම්‍යතාව සුරැකේ.',
    ],
    [
      'Use a signed velocity for each approaching and separating body. Calculate the missing velocity from the common initial and final momentum sum.',
      'ළඟා වන හා වෙන් වන වස්තුවල ප්‍රවේගවලට දිශා අනුව ලකුණු යොදා නොදන්නා ප්‍රවේගය ගන්න.',
      'v₂ = (m₁u₁ + m₂u₂ − m₁v₁)/m₂',
    ],
    [
      'When a projectile passes through a block its loss of momentum becomes the block’s momentum. If it embeds, include the projectile mass in the moving combination.',
      'කුට්ටිය පසාරු කරන ප්‍රක්ෂිප්තයේ ගම්‍යතා අඩුව කුට්ටියට ලැබේ.',
      'MV = m(u − v) • V = mu/(M + m)',
    ],
    [
      'In an oblique impact draw the momentum triangle. Resolve the known deflected momentum perpendicular and parallel to the original direction to find the recoil velocity.',
      'ආනත ගැටුමට ගම්‍යතා ත්‍රිකෝණය අඳින්න. හැරුණු ගම්‍යතාව මුල් දිශාවට ලම්බව හා සමාන්තරව විභේදනය කරන්න.',
    ],
    [
      'For a moving object caught by another body include the initial motion of both bodies. Express the final speed in the ground frame.',
      'චලනය වන වස්තුවක් අල්ලාගැනීමේදී දෙකේම ආරම්භක ගම්‍යතා එකතු කර පොදු ප්‍රවේගය සොයන්න.',
      'V = Σmu/Σm',
    ],
    [
      'Two objects joining after perpendicular approaches keep both momentum components. Divide each component by the combined mass.',
      'ලම්බ දිශාවලින් පැමිණ එක්වන වස්තුවල ගම්‍යතාව අක්ෂ දෙක දිගේ වෙන වෙනම සංස්ථිතිකය.',
      'Vₓ = m₁u₁/(m₁ + m₂) • Vᵧ = m₂u₂/(m₁ + m₂)',
    ],
    [
      'Combine the two perpendicular velocity components by Pythagoras. Measure the final direction from the same horizontal axis used for the resolution.',
      'ලම්බ ප්‍රවේග සංරචකවලින් පයිතගරස් නියමය යොදා අවසන් වේගයත් ඒවායේ අනුපාතයෙන් දිශාවත් ගන්න.',
      'V = √(Vₓ² + Vᵧ²) • tan θ = Vᵧ/Vₓ',
    ],
    [
      'For an impact involving a trolley conserve horizontal momentum through the brief collision. For a launch from a slope use the horizontal component of takeoff speed.',
      'ට්‍රොලිය සමඟ කෙටි ගැටුමේදී තිරස් ගම්‍යතාව සංස්ථිතික ලෙස ගෙන ඉන්පසු චලිතය වෙනම සලකන්න.',
    ],
    [
      'A projectile launched obliquely keeps its horizontal velocity in flight. Its vertical component becomes zero at the highest point.',
      'ආනත ප්‍රක්ෂේපණයේ වායු ප්‍රතිරෝධය නැති විට තිරස් ප්‍රවේගය නියතය. සිරස් ප්‍රවේගය ගුරුත්වය නිසා වෙනස් වේ.',
      'vₓ = u cos θ • vᵧ = u sin θ − gt',
    ],
    [
      'If a projectile breaks into fragments, the centre of mass continues along the original parabola. Use the mass weighted horizontal positions at a common time.',
      'ප්‍රක්ෂිප්තය කැබලි වුවත් ස්කන්ධ කේන්ද්‍රය මුල් පරාවලය දිගේ ගමන් කරයි.',
      'Mx꜀ = m₁x₁ + m₂x₂',
    ],
    [
      'If one fragment falls vertically the other carries all the horizontal momentum. In the stationary block examples balance applied force with static friction.',
      'එක් කැබැල්ලක් සිරස්ව වැටේ නම් අනෙක් කැබැල්ල මුළු තිරස් ගම්‍යතාව දරයි. නිශ්චල කුට්ටි සඳහා යෙදූ බලය ස්ථිතික ඝර්ෂණයට සමාන කරන්න.',
      '(m₁ + m₂)uₓ = m₂v₂ₓ • T = mg • f = P',
    ],
    [
      'Friction opposes relative slipping at a contact. For two blocks moving together the friction forces on their touching surfaces point in opposite directions.',
      'ඝර්ෂණය ස්පර්ශ පෘෂ්ඨ අතර සාපේක්ෂ ලිස්සීමට විරුද්ධ වේ. එකට යන කුට්ටි අතරත් ඝර්ෂණය තිබිය හැකිය.',
    ],
    [
      'A walking foot pushes back against the ground and receives forward friction. On a bicycle the friction direction depends on which wheel is driven.',
      'ඇවිදින විට පාදය බිම පසුපසට තල්ලු කරයි. බිමෙන් පාදයට ඉදිරියට ඝර්ෂණ බලයක් ලැබේ.',
    ],
    [
      'At impending sliding the limiting friction is proportional to the normal reaction. Turning a block onto a smaller face leaves this ideal limiting force unchanged.',
      'ලිස්සීමට ඔන්න මෙන්න විට සීමාකාරී ඝර්ෂණය අභිලම්බ ප්‍රතික්‍රියාවට සමානුපාතිකය.',
      'fₘₐₓ = μₛR',
    ],
    [
      'Plot friction against applied force. Static friction rises to a maximum before dropping to the nearly constant kinetic value.',
      'යෙදූ බලය සමඟ ස්ථිතික ඝර්ෂණය උපරිමයක් දක්වා වැඩී ලිස්සීමේදී චාලක ඝර්ෂණ අගයට අඩු වේ.',
      '0 ≤ fₛ ≤ μₛR • fₖ = μₖR',
    ],
    [
      'Calculate the maximum possible static friction before deciding whether the block moves. For a smaller applied force the actual friction equals the applied force.',
      'කුට්ටිය චලනය වේදැයි තීරණය කිරීමට පෙර උපරිම ස්ථිතික ඝර්ෂණය සොයන්න.',
      'P ≤ μₛmg ⇒ a = 0',
    ],
    [
      'Resolve the pull into vertical and horizontal components. Use the reduced reaction to calculate limiting friction and solve for the coefficient.',
      'ආනත ඇදීම විභේදනය කර අඩු වූ අභිලම්බ ප්‍රතික්‍රියාවෙන් ඝර්ෂණය ගන්න.',
      'R = mg − F sin θ • μₛ = F cos θ/R',
    ],
    [
      'A downward inclined push increases the normal reaction. Compare the force needed to start sliding with the force for an upward pull at the same angle.',
      'පහළට ආනත තල්ලුවෙන් අභිලම්බ ප්‍රතික්‍රියාව වැඩි වේ. ලිස්සීම ඇරඹීමට අවශ්‍ය බල සසඳන්න.',
      'F cos θ = μₛ(mg + F sin θ)',
    ],
    [
      'For a block pulled on a rough floor identify the applied force and the friction at the contact separately. During sliding the difference accelerates the block.',
      'රළු බිමක කුට්ටියට යෙදූ ඇදීම හා ස්පර්ශයේ ඝර්ෂණය වෙන් කර ශුද්ධ බලය ගන්න.',
      'ma = P − μₖmg',
    ],
    [
      'For stacked blocks moving together calculate the friction needed to accelerate the upper mass. Compare it with the limiting friction at the interface.',
      'එක මත එක තැබූ කුට්ටි එක්ව යන විට ඉහළ කුට්ටිය ත්වරණය කිරීමට අවශ්‍ය ඝර්ෂණය සොයන්න.',
      'f = m₁a • a ≤ μₛg',
    ],
    [
      'A load on an accelerating vehicle slips if the friction required exceeds the maximum available. The reaction of the load on the vehicle points backwards.',
      'රථයේ භාරය ත්වරණය කිරීමට අවශ්‍ය බලය සීමාකාරී ඝර්ෂණය ඉක්මවූ විට භාරය ලිස්සයි.',
    ],
    [
      'Resolve gravity for a block on a rough plane. With increasing inclination the downhill component rises while the limiting friction decreases.',
      'රළු තලයේ ආනතිය වැඩි වන විට බරේ තලය දිගේ සංරචකය වැඩී ලම්බ සංරචකය අඩු වේ.',
      'F∥ = mg sin θ • fₘₐₓ = μₛmg cos θ',
    ],
    [
      'Plot the sine and cosine contributions separately as the plane tilts. Their scaled intersection gives the point of impending downward motion.',
      'කෝණයට එරෙහිව තලය දිගේ බර හා සීමාකාරී ඝර්ෂණය ඇඳ වක්‍ර හමුවන කෝණය ගන්න.',
    ],
    [
      'At the angle of repose the downslope weight component equals limiting friction. Divide the two components to determine the static coefficient.',
      'විශ්‍රාන්ති කෝණයේදී පහළ බර සංරචකය සීමාකාරී ඝර්ෂණයට සමානය. කෝණයේ ටැන්ජනය ස්ථිතික ඝර්ෂණ සංගුණකයයි.',
      'μₛ = tan θᵣ',
    ],
    [
      'After sliding starts use kinetic friction in the downslope equation. If the block is moving uphill both weight and friction oppose that motion.',
      'ලිස්සීමේදී චාලක ඝර්ෂණය යොදන්න. කුට්ටිය තලය දිගේ ඉහළට යන විට ඝර්ෂණය පහළටය.',
      'a↓ = g(sin θ − μₖ cos θ) • aᵤ = −g(sin θ + μₖ cos θ)',
    ],
    [
      'For the inclined plane calculation substitute the sine and cosine of the given angle into the normal reaction and friction equations. Check the sign of the resulting acceleration.',
      'දී ඇති කෝණයේ සයිනය හා කෝසයිනය ආදේශ කර ආනත තලයේ බල සංරචක ගණනය කරන්න.',
      'ma = mg sin θ − μₖmg cos θ',
    ],
    [
      'For a force parallel to a rough incline there is a range of values allowing equilibrium. Friction changes direction within this range.',
      'රළු ආනත තලයක සමතුලිතතාව පවත්වාගත හැකි සමාන්තර බල පරාසයේ දෙකෙළවර ඝර්ෂණ දිශා විරුද්ධය.',
      'mg(sin θ − μₛ cos θ) ≤ P ≤ mg(sin θ + μₛ cos θ)',
    ],
    [
      'Treat the stacked blocks as one system while they move together. Isolate the upper block to find the friction it needs to share the acceleration.',
      'ගොඩගැසූ කුට්ටි එකට ගෙන පොදු ත්වරණය ගන්න. ඉහළ කුට්ටිය වෙන් කර ඝර්ෂණය ගන්න.',
      'a = F/(M + m) • f = ma',
    ],
    [
      'A block pressed against a vertical wall inside a moving vehicle needs sufficient horizontal acceleration to prevent falling.',
      'රථයේ සිරස් බිත්තියට තද වූ කුට්ටිය නොවැටීමට ප්‍රමාණවත් තිරස් ත්වරණයක් අවශ්‍යය.',
      'R = ma • μₛR ≥ mg • a ≥ g/μₛ',
    ],
    [
      'Work measures energy transferred through displacement. A constant force parallel to the displacement does positive work when both point the same way.',
      'විස්ථාපනයකින් හුවමාරු වන ශක්තිය කාර්යයයි. සමාන්තර නියත බලය විස්ථාපනයෙන් ගුණ කරන්න.',
      'W = Fs • 1 J = 1 N m',
    ],
    [
      'For an oblique force take the projection along the displacement. The component perpendicular to motion contributes no work.',
      'ආනත බලයක විස්ථාපන දිශාවේ සංරචකය පමණක් කාර්යය කරයි. ලම්බ සංරචකයේ කාර්යය ශූන්‍යය.',
      'W = Fs cos θ • W₉₀ = 0',
    ],
    [
      'A resisting force does negative work. For a moving object inside a vehicle the displacement used in the work calculation depends on the chosen reference frame.',
      'ප්‍රතිරෝධී බලය ඍණ කාර්යයක් කරයි. විස්ථාපනය තෝරාගත් නිරීක්ෂකයාට සාපේක්ෂව ගන්න.',
      'W = −fs',
    ],
    [
      'On a force against displacement graph the area of a rectangle gives the work by a constant force. Add narrow strips when force varies.',
      'බල විස්ථාපන ප්‍රස්තාරයේ වක්‍රය යට වර්ගඵලය කාර්යයයි. නියත බලයට එය සෘජුකෝණයකි.',
      'ΔW = FₓΔx • W = ∫Fₓ dx',
    ],
    [
      'Average power is work divided by time. Instantaneous power equals the force component along the velocity times speed.',
      'කාර්යය කාලයෙන් බෙදූ විට මධ්‍යන්‍ය ක්ෂමතාව ලැබේ. ක්ෂණික ක්ෂමතාව චලිත දිශාවේ බලය හා වේගයේ ගුණිතයයි.',
      '1 W = 1 J s⁻¹ • P = Fv cos θ • W = Pt',
    ],
    [
      'Energy is the capacity to do work. Mechanical energy includes energy of motion and energy associated with configuration or position.',
      'කාර්යය කිරීමේ හැකියාව ශක්තියයි. යාන්ත්‍රික ශක්තියට චාලක හා විභව ශක්ති ඇතුළත්ය.',
    ],
    [
      'Substitute the constant acceleration velocity equation into the work by the resultant force to obtain the kinetic energy change.',
      'ඒකාකාර ත්වරණ සමීකරණය යොදා සම්ප්‍රයුක්ත බලයේ කාර්යය චාලක ශක්ති වෙනසට සමාන බව පෙන්වන්න.',
      'v² − u² = 2as • W = mas = ½m(v² − u²)',
    ],
    [
      'A pulley can reduce the pulling force by increasing the distance pulled. Ideal lifting work depends only on the increase in height.',
      'කප්පියෙන් ඇදිය යුතු දුර වැඩි කර බලය අඩු කළ හැකිය. පරිපූර්ණ විට එසවීමේ කාර්යය නොවෙනස්ය.',
      'Fs = mgh',
    ],
    [
      'Choose a reference level for gravitational potential energy. Stretching or compressing an elastic spring also stores energy.',
      'ගුරුත්වජ විභව ශක්තියට යොමු මට්ටමක් තෝරන්න. දුන්නක් ඇදීමෙන් හෝ සම්පීඩනයෙන් ශක්තිය රැස් වේ.',
      'ΔU = mgΔh',
    ],
    [
      'Within the proportional limit the applied force increases linearly with extension. The area below the straight line is a triangle.',
      'සමානුපාතික සීමාව තුළ බලය විතතිය සමඟ රේඛීයව වැඩේ. ප්‍රස්තාරයේ ත්‍රිකෝණ වර්ගඵලය ගබඩා වූ ශක්තියයි.',
      'F = kx • W = ½Fx',
    ],
    [
      'Spring energy is proportional to extension squared. Doubling the extension requires four times the stored energy.',
      'දුන්නේ ශක්තිය විතතියේ වර්ගයට සමානුපාතිකය. විතතිය දෙගුණ කළ විට ශක්තිය සිව්ගුණ වේ.',
      'U = ½kx² • U₂/U₁ = (x₂/x₁)²',
    ],
    [
      'Energy can move between kinetic, gravitational, elastic and internal forms. Mechanical energy alone decreases when friction heats the surroundings.',
      'චාලක, ගුරුත්වජ, ප්‍රත්‍යාස්ථ හා අභ්‍යන්තර ශක්ති එකිනෙකට පරිවර්තනය වේ.',
    ],
    [
      'In a closed system the total energy remains constant. For ideal mechanical motion the sum of kinetic and potential energies is the same at any two points.',
      'හුදෙකලා පද්ධතියක මුළු ශක්තිය නියතය. අලාභ රහිත චලිතයේ චාලක හා විභව ශක්ති එකතුව නියතය.',
      'K₁ + U₁ = K₂ + U₂',
    ],
    [
      'For a body released from height the loss of gravitational potential energy equals the gain in kinetic energy. The total energy graph is horizontal.',
      'වායු ප්‍රතිරෝධය නැතිව වැටෙන විට ගුරුත්වජ විභව ශක්ති අඩුව චාලක ශක්ති වැඩිවීමට සමානය.',
      'mgH = mgh + ½mv²',
    ],
    [
      'Against height the potential energy rises linearly and kinetic energy falls linearly. They are equal at half the release height.',
      'උස සමඟ විභව ශක්තිය රේඛීයව වැඩි වී චාලක ශක්තිය එම ප්‍රමාණයෙන් අඩු වේ.',
      'U = mgh • K = mg(H − h) • h = H/2',
    ],
    [
      'For a vertical throw kinetic energy reaches zero at the turning point. Both energy curves vary quadratically with time and sum to a constant.',
      'සිරස්ව ඉහළට විසි කළ වස්තුවේ උපරිම උසේදී චාලක ශක්තිය ශූන්‍යය.',
      'K = ½m(u − gt)²',
    ],
    [
      'At the top of an oblique projectile path horizontal motion remains. Minimum kinetic energy is therefore greater than zero.',
      'ආනත ප්‍රක්ෂිප්තයේ ඉහළම තැනත් තිරස් ප්‍රවේගය පවතී. එහි චාලක ශක්තිය අවමය.',
      'Kₘᵢₙ = ½mu²cos²θ',
    ],
    [
      'On a smooth track equal heights imply equal speeds. For a pendulum calculate the vertical fall from the string length and release angle.',
      'සුමට මාර්ගයක එකම උසේදී වේග සමානය. අවලම්බයක වේගය සඳහා සිරස් බැසීම ගන්න.',
      'h = ℓ(1 − cos θ) • v² = 2gh',
    ],
    [
      'A compressed spring launches a body on a smooth surface. At natural length all initial elastic energy has become kinetic energy.',
      'සුමට තලයක සම්පීඩිත දුන්න ස්වාභාවික දිගට එන විට එහි ශක්තිය චාලක ශක්තිය බවට හැරේ.',
      '½kx² = ½mv² • v = x√(k/m)',
    ],
    [
      'For a head-on elastic collision combine momentum and kinetic energy conservation. The relative speed of separation equals the relative speed of approach.',
      'සෘජු ප්‍රත්‍යාස්ථ ගැටුමක ගම්‍යතාව හා චාලක ශක්තිය සුරැකේ. සාපේක්ෂ ළඟාවීමේ හා වෙන්වීමේ වේග සමානය.',
      'u₁ − u₂ = v₂ − v₁',
    ],
    [
      'On a rough horizontal path kinetic energy decreases by the friction work. On a slope also include the change in height.',
      'රළු තිරස් තලයක චාලක ශක්ති අඩුව ඝර්ෂණයට එරෙහි කාර්යයයි. බෑවුමක උස වෙනසත් ගන්න.',
      'K₁ + U₁ = K₂ + U₂ + fs',
    ],
    [
      'For a constant horizontal driving force find applied work and resistance work separately. Add them before solving for final speed.',
      'ගාමක බලයේ කාර්යය හා ප්‍රතිරෝධයේ ඍණ කාර්යය එකතු කර ශුද්ධ කාර්යය ගන්න.',
      '½m(v² − u²) = (F − f)s',
    ],
    [
      'For an inclined pull calculate the horizontal work and the change in normal reaction. Use the new normal reaction in the friction term.',
      'ආනත ඇදීමේ තිරස් කාර්යය සොයා වෙනස් වූ අභිලම්බ ප්‍රතික්‍රියාවෙන් ඝර්ෂණය ගණනය කරන්න.',
      'Wₙₑₜ = [F cos θ − μ(mg − F sin θ)]s',
    ],
    [
      'For motion up an incline divide the supplied energy among increased height, kinetic energy and heating of the surfaces.',
      'බෑවුමක ඉහළට යෑමේදී සැපයූ ශක්තිය විභව හා චාලක ශක්ති වැඩිවීමටත් ඝර්ෂණයටත් වැය වේ.',
      'Wᵢₙ = mgΔh + ½m(v² − u²) + fs',
    ],
    [
      'Compare the velocity found from the net work with the value from constant acceleration. Both methods use the same resultant force.',
      'ශුද්ධ කාර්යයෙන් ලැබෙන ප්‍රවේගය නියත ත්වරණ සමීකරණයෙන් ලැබෙන ප්‍රවේගය හා සසඳන්න.',
      'v² = u² + 2(F − f)s/m',
    ],
    [
      'For a body stopped by constant resistance the work done against resistance equals the initial kinetic energy. The stopping distance varies as the square of the speed.',
      'නියත ප්‍රතිරෝධයකින් නවතන විට ඊට එරෙහිව කළ කාර්යය මුල් චාලක ශක්තියයි.',
      'fs = ½mu² • s = mu²/(2f)',
    ],
    [
      'When lifting a load vertically distinguish work done by the lifting force from the net work. At constant speed all supplied energy increases gravitational energy.',
      'සිරස්ව එසවීමේදී එසවුම් බලයේ කාර්යයෙන් බරට එරෙහි කාර්යය අඩු කර ශුද්ධ කාර්යය ගන්න.',
      'W = mgh • P = mgv',
    ],
    [
      'To raise material from several levels multiply each weight by its own lifting distance. Equivalently use the rise of the centre of mass of the complete load.',
      'මට්ටම් කිහිපයක ද්‍රව්‍ය එසවීමේ කාර්යය සඳහා එක් එක් බර එය එසවූ උසින් ගුණ කර එකතු කරන්න.',
      'W = Σmᵢghᵢ',
    ],
    [
      'Divide useful lifting work by elapsed time for output power. Convert minutes to seconds and compare this power with the supplied power to find efficiency.',
      'මිනිත්තු තත්පරවලට හරවා ප්‍රයෝජනවත් එසවුම් කාර්යය කාලයෙන් බෙදා ප්‍රතිදාන ක්ෂමතාව ගන්න.',
      'η = Pₒᵤₜ/Pᵢₙ × 100%',
    ],
    [
      'For a varying horizontal force integrate over distance. Calculate the rectangular part of the graph and the extra triangular part separately.',
      'වෙනස් වන තිරස් බලයේ කාර්යය දුර අනුව අනුකලනයෙන් හෝ ප්‍රස්තාරයේ වර්ගඵල එකතුවෙන් ගන්න.',
      'W = F₀s + ½(F₁ − F₀)s',
    ],
    [
      'For a hanging mass descending while another moves along the table the loss of potential energy supplies both kinetic energies and friction work.',
      'එල්ලෙන ස්කන්ධය පහළට යද්දී නැතිවන විභව ශක්තියෙන් මේසය මත ස්කන්ධයටත් චාලක ශක්තිය ලැබේ.',
      'mgh = ½(M + m)v² + fs',
    ],
    [
      'For constant acceleration from rest the speed rises linearly with time. A constant driving force therefore produces a straight power against time graph.',
      'නිශ්චලතාවෙන් නියත ත්වරණයට එන විට වේගය කාලය සමඟ රේඛීයව වැඩේ. නියත බලයේ ක්ෂමතාවත් එසේමය.',
      'P = Fv = Fat',
    ],
    [
      'At steady speed on a gradient the engine balances road resistance and the component of weight down the slope.',
      'නියත වේගයෙන් කන්ද නගින විට එන්ජින් බලය මාර්ග ප්‍රතිරෝධය හා පහළ බර සංරචකය තුලනය කරයි.',
      'F = P/v • R = P/v − mg sin θ',
    ],
    [
      'Convert road speeds to metres per second before substituting in the power equation. At fixed output power increasing speed reduces the available driving force.',
      'වේගය තත්පරයට මීටරවලට හරවන්න. නියත ක්ෂමතාවකදී වේගය වැඩි වන විට ගාමක බලය අඩු වේ.',
      'v = 5V/18 • F = P/v',
    ],
    [
      'Compare the heights of successive points on a smooth curved track. Only the difference in height is needed to obtain the change in speed squared.',
      'සුමට වක්‍ර මාර්ගයේ ලක්ෂ්‍ය දෙකක වේග අතර සම්බන්ධයට අවශ්‍ය වන්නේ ඒවායේ උස වෙනසයි.',
      'v₂² = v₁² + 2g(h₁ − h₂)',
    ],
    [
      'After finding the speed from energy, use the local radius and the inward force equation to calculate the reaction at a crest or trough.',
      'ශක්තියෙන් වේගය ලබා අදාළ ස්ථානයේ වක්‍රතා අරය හා කේන්ද්‍රාභිමුඛ බලයෙන් ප්‍රතික්‍රියාව සොයන්න.',
      'mg − R = mv²/r • R − mg = mv²/r',
    ],
    [
      'For a pendulum released at an angle calculate its initial height above the lowest point. Combine the energy equation with the radial force equation there.',
      'ආනතව මුදාහළ අවලම්බයේ පහළම ලක්ෂ්‍යයට ඉහළින් මුල් උස සොයා පහළ වේගය ගන්න.',
      'vᵦ² = 2gℓ(1 − cos θ) • Tᵦ = mg + mvᵦ²/ℓ',
    ],
    [
      'A peg changes the radius of the swinging bob without changing its speed at the instant the string touches it. Measure subsequent heights from the same lowest point.',
      'තන්තුව ඇණයක ගැටුණු මොහොතේ ගෝලයේ වේගය නොවෙනස්ව පැද්දීමේ අරය වෙනස් වේ.',
    ],
    [
      'At a turning point on either side of a pendulum the speed is zero. With negligible losses the two extreme positions are at the same vertical height.',
      'අවලම්බයේ දෙපස හැරවුම් ලක්ෂ්‍යවල වේගය ශූන්‍යය. හානි නැති විට උස සමානය.',
      'h₁ = h₂ • ℓ₁(1 − cos α) = ℓ₂(1 − cos β)',
    ],
    [
      'In a collision followed by a rise separate the short momentum transfer from the longer ascent. Find the speed immediately after impact from the maximum height.',
      'ගැටුම හා පසුව ඉහළ නැගීම වෙන් කර පළමුව ගම්‍යතාවත් දෙවනුව යාන්ත්‍රික ශක්තියත් යොදන්න.',
      'V = √(2gh)',
    ],
    [
      'For connected masses moving the same distance use one common speed. For a spring between moving masses include its stored energy at maximum compression.',
      'එකම දුර යන සම්බන්ධිත ස්කන්ධවලට පොදු වේගයක් ගන්න. දුන්නේ විතතියට සාපේක්ෂ විස්ථාපනය ගන්න.',
      'Uₛ = ½kx²',
    ],
    [
      'At greatest compression the two bodies momentarily have the same velocity. The reduction in relative kinetic energy appears as spring energy.',
      'උපරිම සම්පීඩනයේදී වස්තු දෙකේ ප්‍රවේග මොහොතකට සමාන වේ. චාලක ශක්ති අඩුව දුන්නේ රැස් වේ.',
      'V = (m₁u₁ + m₂u₂)/(m₁ + m₂) • ΔK = ½kx²',
    ],
    [
      'A ballistic pendulum traps a projectile. Conserve momentum during embedding and mechanical energy during the swing to recover the projectile speed.',
      'බැලිස්ටික් අවලම්බයට ප්‍රක්ෂිප්තය කාවදින විට ගම්‍යතාවත් ඉහළ යන විට යාන්ත්‍රික ශක්තියත් සුරැකේ.',
      'mu = (M + m)V • u = (M + m)√(2gh)/m',
    ],
    [
      'For identical masses in a head-on elastic collision with one initially stationary the incoming mass stops and the target takes its speed.',
      'සමාන ස්කන්ධවල සෘජු ප්‍රත්‍යාස්ථ ගැටුමකදී එන වස්තුව නැවතී නිශ්චල වස්තුව මුල් ප්‍රවේගය ගනී.',
      'v₁ = 0 • v₂ = u₁',
    ],
    [
      'For unequal masses combine the momentum equation with reversal of relative velocity. A lighter projectile rebounds from a heavier stationary target.',
      'අසමාන ස්කන්ධ සඳහා ගම්‍යතා සංස්ථිතිය හා සාපේක්ෂ ප්‍රවේගය ආපසු හැරීම එක්ව යොදන්න.',
      'v₁ = (m₁ − m₂)u₁/(m₁ + m₂) • v₂ = 2m₁u₁/(m₁ + m₂)',
    ],
    [
      'For a partly elastic collision multiply the approach speed by the restitution coefficient to obtain the separation speed. Solve with momentum conservation.',
      'අර්ධ ප්‍රත්‍යාස්ථ ගැටුමක ළඟාවීමේ සාපේක්ෂ වේගය ප්‍රත්‍යාගති සංගුණකයෙන් ගුණ කර වෙන්වීමේ වේගය ගන්න.',
      'v₂ − v₁ = e(u₁ − u₂)',
    ],
    [
      'The coefficient of restitution uses relative speeds along the line of impact. Complete sticking gives zero and an elastic impact gives unity.',
      'ප්‍රත්‍යාගති සංගුණකයට ගැටුම් රේඛාව දිගේ සාපේක්ෂ වේග ගන්න. ඇලී ගිය විට එය ශූන්‍යය.',
      'e = (v₂ − v₁)/(u₁ − u₂) • 0 ≤ e ≤ 1',
    ],
    [
      'For pumping liquid calculate mass delivered per second from density and volume flow. Multiply by gravitational energy per kilogram to obtain useful power.',
      'පොම්පයේ පරිමා ප්‍රවාහ සීඝ්‍රතාව ඝනත්වයෙන් ගුණ කර තත්පරයකදී එසවෙන ස්කන්ධය ගන්න.',
      'ṁ = ρQ • P = ρQgh',
    ],
    [
      'For a vehicle moving uniformly the engine power supplies the work against resistance each second. Convert the given power rating before calculating resistance.',
      'ඒකාකාරව යන රථයේ එන්ජින් ක්ෂමතාව තත්පරයකදී ප්‍රතිරෝධයට එරෙහිව කරන කාර්යයයි.',
      '1 kW = 1000 W • R = P/v',
    ],
    [
      'Compare engine power on a level road and an incline. At the same speed the extra climbing power depends on the vertical speed.',
      'එකම වේගයෙන් සමතලයේ හා කන්දක යන විට අමතර ක්ෂමතාව ගුරුත්වයට එරෙහිව වැය වේ.',
      'ΔP = mgv sin θ',
    ],
    [
      'For a water power system multiply the mass flow by the loss of gravitational energy per kilogram. Account for efficiency when finding electrical output.',
      'ජල විදුලි පද්ධතියක ස්කන්ධ ප්‍රවාහ සීඝ්‍රතාව ඒකක ස්කන්ධයක විභව ශක්ති අඩුවෙන් ගුණ කරන්න.',
      'Pₒ = ηṁgh • Q = ṁ/ρ',
    ],
    [
      'The energy delivered by a jet each second is its kinetic power. Substitute the mass flow through the nozzle to obtain the cubic speed dependence.',
      'ජල ධාරාවේ ක්ෂමතාව තත්පරයකට ගෙනයන චාලක ශක්තියයි. හරස්කඩ හා වේගයෙන් ස්කන්ධ ප්‍රවාහය ගන්න.',
      'Pⱼ = ½ṁv² = ½ρAv³',
    ],
  ],
  'mechanics-3': [
    [
      'The third mechanics notebook opens with a cover. Circular motion starts on page 2 and rotational dynamics follows.',
      'තුන්වන යාන්ත්‍ර විද්‍යා පොතේ කවරයයි. දෙවන පිටුවෙන් වෘත්ත චලිතය ඇරඹේ.',
    ],
    [
      'Angular displacement is measured at the centre between the initial and final radii. One radian subtends an arc equal to the radius.',
      'මුල් හා අවසන් අර අතර කේන්ද්‍ර කෝණය කෝණික විස්ථාපනයයි. චාප දිග අරයට සමාන විට කෝණය රේඩියනයකි.',
      'θ = s/r • 360° = 2π rad',
    ],
    [
      'Divide the angle swept by elapsed time for mean angular velocity. Angular acceleration measures the change of angular velocity per unit time.',
      'හැරුණු කෝණය කාලයෙන් බෙදා මධ්‍යන්‍ය කෝණික ප්‍රවේගය ගන්න. එය වෙනස් වන සීඝ්‍රතාව කෝණික ත්වරණයයි.',
      'ω = Δθ/Δt • α = Δω/Δt',
    ],
    [
      'One revolution takes a period and covers one circumference. Points on a rigid rotating disc have the same angular speed but different linear speeds.',
      'එක් වටයක කාලය ආවර්ත කාලයයි. දෘඪ තැටියේ සියලු ලක්ෂ්‍යවල කෝණික ප්‍රවේගය සමානය.',
      'f = 1/T • ω = 2πf • v = rω • aₜ = rα',
    ],
    [
      'Subtract two nearby tangential velocity vectors. The velocity triangle and the triangle of radii have the same small angle.',
      'ළඟ ලක්ෂ්‍ය දෙකේ ස්පර්ශක ප්‍රවේග දෛශික අඩු කරන්න. ප්‍රවේග හා අර ත්‍රිකෝණ සමරූපීය.',
      'Δv/v ≈ Δs/r',
    ],
    [
      'Dividing the velocity change by time gives inward centripetal acceleration. Multiply by mass for the required resultant force.',
      'ප්‍රවේග වෙනස කාලයෙන් බෙදා කේන්ද්‍රාභිමුඛ ත්වරණය ගන්න. එය ස්කන්ධයෙන් ගුණ කර බලය සොයන්න.',
      'aᵣ = v²/r = rω² • Fᵣ = mv²/r',
    ],
    [
      'The centripetal force is the inward resultant of the actual forces. In uniform circular motion it does no work because it is perpendicular to the velocity.',
      'කේන්ද්‍රාභිමුඛ බලය යනු ඇති බලවල කේන්ද්‍රය දෙසට සම්ප්‍රයුක්තයයි. ඒකාකාර වෘත්ත චලිතයේ එය ප්‍රවේගයට ලම්බය.',
    ],
    [
      'For a particle on a smooth horizontal table weight and normal reaction cancel. The string tension supplies the radial force.',
      'සුමට තිරස් මේසය මත බර හා ප්‍රතික්‍රියාව තුලනය වේ. තන්තුවේ ආතතිය කේන්ද්‍රාභිමුඛ බලය සපයයි.',
      'T = mv²/r',
    ],
    [
      'At the top of a vertical circle both weight and tension point inward. At the bottom weight points away from the centre.',
      'සිරස් වෘත්තයේ මුදුනේ බර හා ආතතිය දෙකම ඇතුළටය. පතුලේ බර පිටතටය.',
      'Tₜ + mg = mvₜ²/r • Tᵦ − mg = mvᵦ²/r',
    ],
    [
      'Resolve the conical pendulum tension vertically and horizontally. The vertical component balances weight while the horizontal component accelerates the bob.',
      'කේතුක අවලම්බයේ ආතතියේ සිරස් සංරචකය බර තුලනය කරයි. තිරස් සංරචකය කේන්ද්‍රය දෙසටය.',
      'T cos θ = mg • T sin θ = mv²/r',
    ],
    [
      'For motion inside a smooth cone resolve the normal reaction into vertical and radial components. Their ratio fixes the speed at a given radius.',
      'සුමට කේතුව තුළ චලිතයේ අභිලම්බ ප්‍රතික්‍රියාව සිරස් හා අරීය දිශාවලට විභේදනය කරන්න.',
      'Rᵣ/Rᵥ = v²/(rg)',
    ],
    [
      'Static friction supplies the inward force for a vehicle on a level bend. At the limiting speed the friction reaches its maximum.',
      'සමතල වංගුවක රථයට ඇතුළට බලය දෙන්නේ ස්ථිතික ඝර්ෂණයයි. උපරිම වේගයේදී සීමාකාරී ඝර්ෂණය යොදන්න.',
      'mv²/r ≤ μmg • vₘₐₓ = √(μrg)',
    ],
    [
      'A cyclist leans towards the centre of the turn so the resultant ground force passes through the centre of mass.',
      'පාපැදිකරු වංගුව තුළට ඇල වන්නේ පොළොවේ සම්ප්‍රයුක්ත බලයේ ක්‍රියා රේඛාව ස්කන්ධ කේන්ද්‍රය හරහා යන ලෙසය.',
      'tan θ = v²/(rg)',
    ],
    [
      'On a banked track the horizontal component of the normal force provides centripetal acceleration at the design speed.',
      'ආනත කළ වංගුවේ අභිලම්බ ප්‍රතික්‍රියාවේ තිරස් සංරචකය කේන්ද්‍රාභිමුඛ බලය සපයයි.',
      'R cos θ = mg • R sin θ = mv²/r • v = √(rg tan θ)',
    ],
    [
      'Find the tension at the specified speed and compare with the breaking load. For the hanging counterweight the tension equals its weight when stationary.',
      'දී ඇති වේගයේ ආතතිය සොයා තන්තුව කැඩෙන ආතතිය හා සසඳන්න.',
      'T = 0.50 × 5²/0.20 = 62.5 N • vₘₐₓ = √(200 × 0.20/0.50) = 4√5 m/s • v = √(Mgr/m)',
    ],
    [
      'At the bottom of a dip the normal force exceeds weight. On the crest of a hill it is smaller and contact ends when the normal force reaches zero.',
      'වළක පතුලේ ප්‍රතික්‍රියාව බරට වැඩිය. කන්දක මුදුනේ එය බරට අඩු වේ.',
      'R = mg ± mv²/r • vₘₐₓ = √(gr)',
    ],
    [
      'Choose an arbitrary point on the vertical loop. Use the height above the bottom for the energy equation and the inward component of weight for the radial equation.',
      'සිරස් පුඩුවේ ලක්ෂ්‍යයක වේගයට පතුලේ සිට උසත් අරීය බලයට බරේ අදාළ සංරචකයත් ගන්න.',
      'v² = vᵦ² − 2gh',
    ],
    [
      'For a string just remaining taut the tension at the top is zero. The fall through a diameter adds four times gravity times radius to the squared speed.',
      'තන්තුව යන්තම් තදව පවතින විට මුදුනේ ආතතිය ශූන්‍යය. පතුල දක්වා බැසීම විෂ්කම්භයයි.',
      'vₜ² = gr • vᵦ² = 5gr • Tᵦ = 6mg',
    ],
    [
      'Release a body from rest on the incline. The minimum starting height for completing the smooth loop is two and a half radii above the bottom.',
      'බෑවුමේ නිශ්චලතාවෙන් මුදාහළ වස්තුවක් පුඩුව සම්පූර්ණ කිරීමට මුදුනේ අවම වේගයෙන් ආරම්භක උස සොයන්න.',
      'r = 0.40 m • vᵦ² = 20 m² s⁻² • H = 1.0 m • Nᵦ = 120 N',
    ],
    [
      'Recalculate the speed and inward weight component at each height before finding the contact force.',
      'සෑම උසකටම වේගය හා ඇතුළට ඇති බර සංරචකය නැවත සොයා ස්පර්ශ බලය ගණනය කරන්න.',
      'h = 0.40 m ⇒ N = 2 × 12/0.40 = 60 N • h = 0.60 m ⇒ N = 2 × 8/0.40 − 20 cos 60° = 30 N',
    ],
    [
      'For a swinging bob at an angle resolve the weight along and perpendicular to the string. Only the transverse component changes the speed.',
      'පැද්දෙන ගෝලයේ බර තන්තුව දිගේ හා ඊට ලම්බව විභේදනය කරන්න. ලම්බ සංරචකයෙන් ස්පර්ශක ත්වරණය ඇති වේ.',
      'aₜ = g sin θ • T − mg cos θ = mv²/ℓ',
    ],
    [
      'When a string moving horizontally reaches a peg the centre of rotation changes. Keep the instantaneous speed and use the shorter radius for the new radial acceleration.',
      'තන්තුව ඇණයට හසු වන විට භ්‍රමණ කේන්ද්‍රය වෙනස් වේ. එම ක්ෂණයේ වේගයම නව අරයට යොදන්න.',
    ],
    [
      'Relate the height of the conical pendulum to its angular speed by dividing the two tension equations.',
      'කේතුක අවලම්බයේ ආතති සමීකරණ බෙදා සිරස් උස හා කෝණික වේගය සම්බන්ධ කරන්න.',
      'h = ℓ cos θ • tan θ = r/h • h = g/ω²',
    ],
    [
      'In a rotating cylinder the wall provides an inward normal force. Upward static friction prevents sliding when the floor is lowered.',
      'භ්‍රමණ සිලින්ඩරයේ බිත්තියෙන් ඇතුළට ප්‍රතික්‍රියාව ලැබේ. උඩුකුරු ස්ථිතික ඝර්ෂණය පහළට ලිස්සීම වළකයි.',
      'R = mω²r • μR ≥ mg • ωₘᵢₙ = √(g/μr)',
    ],
    [
      'For two symmetric inclined strings resolve each tension separately. Add the inward components and combine the vertical components with their signs.',
      'සමමිතික ආනත තන්තු දෙකේ ආතති වෙන වෙනම විභේදනය කර ඇතුළට ඇති සංරචක එකතු කරන්න.',
    ],
    [
      'The right hand rule assigns a direction along the rotation axis to angular velocity. Angular acceleration describes changes of this vector.',
      'දකුණත් නියමයෙන් භ්‍රමණ අක්ෂය දිගේ කෝණික ප්‍රවේගයේ දිශාව සොයන්න.',
      'ω = dθ/dt • α = dω/dt',
    ],
    [
      'Compare the equations for constant linear and angular acceleration. A mass farther from the pivot is harder to start or stop rotating.',
      'නියත රේඛීය හා කෝණික ත්වරණ සමීකරණ සසඳන්න. අක්ෂයෙන් ඈත ස්කන්ධයක් හැරවීම අපහසුය.',
      'ω = ω₀ + αt • θ = ω₀t + ½αt² • ω² = ω₀² + 2αθ',
    ],
    [
      'Sum each particle mass times the square of its perpendicular distance from the axis. The radius of gyration gives the same inertia with all mass at one distance.',
      'එක් එක් ස්කන්ධය අක්ෂයට ලම්බ දුරේ වර්ගයෙන් ගුණ කර එකතු කළ විට අවස්ථිති ඝූර්ණය ලැබේ.',
      'I = Σmr² = Mk² • kg m²',
    ],
    [
      'Compare a rod about its centre and end with a ring and a disc about their symmetry axes. A ring concentrates its mass at the rim.',
      'දණ්ඩක මැද හා කෙළවර වටා අවස්ථිති ඝූර්ණ වෙනස්ය. එකම අරය හා ස්කන්ධයට වළල්ලේ අගය තැටියට වැඩිය.',
      'ML²/12 • ML²/3 • MR² • ½MR²',
    ],
    [
      'For the same mass and radius a thin cylindrical shell has twice the axial inertia of a solid cylinder. A solid sphere has a smaller value.',
      'සමාන අරය හා ස්කන්ධය සඳහා සිහින් සිලින්ඩරාකාර කවචයේ අක්ෂීය අවස්ථිති ඝූර්ණය ඝන සිලින්ඩරයේ මෙන් දෙගුණයකි.',
      'MR² • ½MR² • ⅖MR²',
    ],
    [
      'Multiply each tangential momentum by its radius and add the contributions about the rotation axis.',
      'අංශු සියල්ලේ ස්පර්ශක ගම්‍යතා ඒ ඒ අරයෙන් ගුණ කර එකතු කර කෝණික ගම්‍යතාව ගන්න.',
      'L = Σmvr = Σmr²ω = Iω',
    ],
    [
      'The rate of change of angular momentum equals the resultant external torque. For fixed inertia this reduces to the angular acceleration law.',
      'කෝණික ගම්‍යතාව වෙනස් වන සීඝ්‍රතාව සම්ප්‍රයුක්ත බාහිර ව්‍යාවර්තයයි.',
      'τ = dL/dt • τ = Iα',
    ],
    [
      'With zero resultant external torque angular momentum remains constant. Reducing the distance of moving masses from the axis increases the rotation rate.',
      'බාහිර ව්‍යාවර්තය ශූන්‍ය නම් කෝණික ගම්‍යතාව නියතය. ස්කන්ධ අක්ෂය වෙත ගෙන ආ විට කෝණික වේගය වැඩි වේ.',
      'I₁ω₁ = I₂ω₂',
    ],
    [
      'A tangential force acts through an arc as the body turns. Torque times angular displacement gives the work for constant torque.',
      'ස්පර්ශක බලය චාපයක් දිගේ කාර්යය කරයි. නියත ව්‍යාවර්තය කෝණික විස්ථාපනයෙන් ගුණ කරන්න.',
      'W = Frθ = τθ • P = τω',
    ],
    [
      'Add the kinetic energies of all rotating particles. Replace each linear speed by radius times angular speed.',
      'අංශුවල රේඛීය වේග අරය හා කෝණික වේගයෙන් ලියා චාලක ශක්ති එකතු කරන්න.',
      'K = Σ½m(rω)² = ½Iω²',
    ],
    [
      'Match linear momentum, force and work with their rotational forms. Convert revolutions per minute before calculating angular momentum.',
      'රේඛීය ගම්‍යතාව, බලය හා කාර්යයට අනුරූප භ්‍රමණ රාශි සසඳන්න. මිනිත්තුවට වට තත්පරයට රේඩියන කරන්න.',
      'p = mv • L = Iω • ω = 2πN/60',
    ],
    [
      'Use the initial and final angular speeds to calculate uniform acceleration. The product of torque and instantaneous angular speed gives power.',
      'මුල් හා අවසන් කෝණික වේගවලින් නියත කෝණික ත්වරණය සොයන්න. ව්‍යාවර්තය හා කෝණික වේගයේ ගුණිතය ක්ෂමතාවයි.',
      'α = (ω − ω₀)/t • τ = Iα • P = τω',
    ],
    [
      'For the rotating disc find inertia about the central axis. The tangential force at the rim equals the applied torque divided by radius.',
      'තැටියේ කේන්ද්‍රීය අක්ෂය වටා අවස්ථිති ඝූර්ණය සොයා දාරයේ ස්පර්ශක බලයෙන් ව්‍යාවර්තය ගන්න.',
      'I = ½MR² • F = Iα/R',
    ],
    [
      'A constant pull on a cord wound round a wheel exerts constant torque. Use the angular acceleration to find the speed after the specified time.',
      'රෝදයක් වටා එතූ නූල නියත බලයකින් ඇදීමෙන් නියත ව්‍යාවර්තයක් ලැබේ. ඉන් කෝණික ත්වරණය සොයන්න.',
      'τ = Tr • ω = ω₀ + Trt/I',
    ],
    [
      'Calculate the angular displacement during the pull and check the work against the increase of rotational energy.',
      'ඇදීම අතරතුර කෝණික විස්ථාපනයෙන් කළ කාර්යය සොයා භ්‍රමණ චාලක ශක්ති වැඩිවීම සමඟ සසඳන්න.',
      'θ = ½(ω₀ + ω)t • τθ = ½I(ω² − ω₀²)',
    ],
    [
      'A descending mass turns a wheel through a light string. The string tension is less than the hanging weight during downward acceleration.',
      'පහළට ත්වරණය වන භාරය තන්තුවෙන් රෝදය කරකවයි. ආතතිය භාරයේ බරට අඩුය.',
      'mg − T = ma • Tr = Iα • a = rα',
    ],
    [
      'With masses on both sides of a massive pulley the tensions differ. Write a separate equation of motion for each mass.',
      'ස්කන්ධය ඇති කප්පියක දෙපස ආතති වෙනස්ය. දෙපස භාරවලට වෙනම චලිත සමීකරණ ලියන්න.',
      'I = 0.020 kg m² • T₁ − 10 = a • 20 − T₂ = 2a',
    ],
    [
      'The tension difference provides the pulley torque. Eliminate both tensions to find the common acceleration and then recover the individual tensions.',
      'ආතති වෙනස කප්පියට ව්‍යාවර්තය දෙයි. සමීකරණවලින් ආතති දෙක ඉවත් කර පොදු ත්වරණය ගන්න.',
      'T₂ − T₁ = 2a • a = 2 m s⁻² • α = 20 rad s⁻² • T₁ = 12 N • T₂ = 16 N',
    ],
    [
      'Two cords wound on different radii have the same angular acceleration and different linear accelerations. Subtract the opposing moments.',
      'වෙනස් අරවල එතූ නූල් දෙකට එකම කෝණික ත්වරණයත් වෙනස් රේඛීය ත්වරණත් ඇත.',
      'a₁ = r₁α • a₂ = r₂α • T₁r₁ − T₂r₂ = Iα',
    ],
    [
      'For a falling spool include the translational acceleration of its centre and rotation about that centre. The taut cord unwinds at the smaller radius.',
      'දිගහැරෙමින් වැටෙන රීලයේ කේන්ද්‍රයේ රේඛීය ත්වරණයත් කේන්ද්‍රය වටා භ්‍රමණයත් සලකන්න.',
      'a = g/(1 + I/(mr²))',
    ],
    [
      'A hanging mass pulls a string wound around a horizontal disc. Use the winding radius in the torque equation and the full disc radius in its inertia.',
      'එල්ලෙන භාරය තිරස් තැටිය කරකවයි. ආතතියේ ව්‍යාවර්තයට නූල එතූ අරය ගන්න.',
      'mg − T = ma • Tr = ½MR²α',
    ],
    [
      'After the driving force is removed a resisting torque slows the disc. Find the stopping angle from the decrease in rotational kinetic energy.',
      'ගාමක බලය ඉවත් කළ පසු ප්‍රතිරෝධී ව්‍යාවර්තයෙන් තැටිය මන්දනය වේ. නවතින තෙක් හැරෙන කෝණය සොයන්න.',
      'τθ = ½Iω₀²',
    ],
    [
      'A person turning on a platform changes the moment of inertia by moving masses. Inward motion raises the rotational energy through work done by the person.',
      'භ්‍රමණ වේදිකාවක බර ඇතුළට ගත් විට අවස්ථිති ඝූර්ණය අඩුවී කෝණික වේගය වැඩි වේ.',
      'K = L²/(2I)',
    ],
    [
      'Include both the platform inertia and the contribution of the person at each radius before applying conservation of angular momentum.',
      'කෝණික ගම්‍යතා සංස්ථිතිය යෙදීමට පෙර වේදිකාවේ හා පුද්ගලයාගේ අවස්ථිති ඝූර්ණ එක් කරන්න.',
      '(I + mr₁²)ω₁ = (I + mr₂²)ω₂',
    ],
    [
      'For a particle attaching to a rotating body take angular momentum about the axle. Add the particle inertia to the original inertia for the final motion.',
      'භ්‍රමණ වස්තුවට අංශුවක් ඇලෙන විට අක්ෂය වටා අංශුවේ මුල් කෝණික ගම්‍යතාවත් ගන්න.',
      'Iω₀ + mvb = (I + mr²)ω',
    ],
    [
      'A rotating rod falling from rest loses gravitational potential energy as its centre descends. Use its inertia about the hinge.',
      'දණ්ඩ හැරී වැටෙන විට ස්කන්ධ කේන්ද්‍රය පහළ යයි. විභව ශක්ති අඩුව භ්‍රමණ චාලක ශක්තියට හැරේ.',
      'MgΔh = ½Iω² • I = ML²/3',
    ],
    [
      'Find the end speed from angular speed. For an angular displacement from the vertical calculate the change of height using the cosine of the angle.',
      'කෝණික වේගයෙන් දණ්ඩ අග වේගය ගන්න. සිරස සමඟ කෝණයෙන් කේන්ද්‍රයේ උස වෙනස ගන්න.',
      'v = Lω • Δh = (L/2)(1 − cos θ)',
    ],
    [
      'Pure rolling combines translation and rotation. The bottom point is momentarily stationary relative to the ground and the top moves twice as fast as the centre.',
      'ලිස්සීමක් නැති පෙරළීමේදී ස්කන්ධ කේන්ද්‍රය ඉදිරියට යන අතර වස්තුව ඒ වටා භ්‍රමණය වේ. බිම ස්පර්ශ කරන ලක්ෂ්‍යය ක්ෂණිකව නිශ්චලය.',
      'v = Rω • vₜ = 2v',
    ],
    [
      'Use the contact point as the instantaneous centre. Adding translational and rotational energies gives different totals for a ring, disc and solid sphere.',
      'ස්පර්ශ ලක්ෂ්‍යය ක්ෂණික භ්‍රමණ කේන්ද්‍රය ලෙස ගන්න. මුළු චාලක ශක්තිය ස්කන්ධ කේන්ද්‍රයේ චලිතය හා ඒ වටා භ්‍රමණය නිසා ලැබෙන ශක්ති එකතුවයි.',
      'K = ½Mv² + ½Iω² • Mv² • ¾Mv² • ⁷⁄₁₀Mv²',
    ],
    [
      'A body rolling down an incline converts gravitational energy into both kinds of kinetic energy. Substitute the inertia factor for each shape.',
      'තලයක් දිගේ පෙරළෙන විට ගුරුත්වජ විභව ශක්තිය ස්කන්ධ කේන්ද්‍රයේ හා භ්‍රමණයේ චාලක ශක්තිවලට හැරේ.',
      'I = kMR² • v = √(2gh/(1 + k))',
    ],
    [
      'Compare the arrival times from the same height. The solid sphere accelerates faster than the disc and the ring because its inertia factor is smaller.',
      'එකම උසින් ලිස්සීමකින් තොරව පෙරළෙන ඝන ගෝලයේ ත්වරණය තැටියට වැඩි නිසා එය කලින් ළඟා වේ.',
      'a = g sin θ/(1 + k) • 5/7 > 2/3 > 1/2',
    ],
    [
      'Static friction supplies the rolling torque. For a disc unwinding from a vertical string use the tension as the torque-producing force.',
      'පෙරළීමට ව්‍යාවර්තය දෙන්නේ ස්ථිතික ඝර්ෂණයයි. සිරස් තන්තුවකින් දිගහැරෙන තැටියට ආතතියේ ව්‍යාවර්තය ගන්න.',
      'TR = Iα • mg − T = ma • a = 2g/3',
    ],
    [
      'Substitute the disc acceleration into the force equation. After descending from rest the speed follows from the distance fallen.',
      'තැටියේ ත්වරණය බල සමීකරණයට ආදේශ කරන්න. නිශ්චලතාවෙන් බැස ඇති දුරෙන් වේගය සොයන්න.',
      'T = mg/3 • v² = 2ah = 4gh/3',
    ],
    [
      'Pressure is the normal force per unit area. Density is mass per unit volume and relative density is a ratio with no units.',
      'ඒකක වර්ගඵලයකට ලම්බ බලය පීඩනයයි. ඒකක පරිමාවක ස්කන්ධය ඝනත්වයයි. සාපේක්ෂ ඝනත්වයට ඒකක නැත.',
      'ρ = m/V • P = F/A • 1 Pa = 1 N m⁻²',
    ],
    [
      'Balance the forces on a stationary vertical column of liquid. The pressure difference supports its weight.',
      'නිශ්චල සිරස් ද්‍රව කඳක ඉහළ හා පහළ පීඩන වෙනසින් එහි බර දරා ගනී.',
      'ΔP A = ρAhg • P = P₀ + ρgh',
    ],
    [
      'The pressure against depth graph has a surface intercept and a slope proportional to density. Add the contributions of successive liquid layers.',
      'ගැඹුරට එරෙහි පීඩන ප්‍රස්තාරයේ සිරස් ඛණ්ඩය මතුපිට පීඩනයයි. අනුක්‍රමණය ඝනත්වයට සමානුපාතිකය.',
      'dP/dh = ρg • P = P₀ + Σρᵢghᵢ',
    ],
    [
      'Pressure decreases with increasing height in a stationary liquid. Communicating vessels open to the same atmosphere settle at a common free level.',
      'නිශ්චල ද්‍රවයක ඉහළට පීඩනය අඩු වේ. විවෘත සම්බන්ධිත භාජනවල එකම ද්‍රවය එකම මට්ටමට එයි.',
    ],
    [
      'Pressure acts normally on every surface of an immersed object. Equal pressures in different directions prevent a stationary fluid element from accelerating sideways.',
      'ගිලුණු වස්තුවේ සෑම පෘෂ්ඨයකටම පීඩන බලය ලම්බය. එක් ලක්ෂ්‍යයක පීඩනය සියලු දිශාවල සමානය.',
    ],
    [
      'Use force balance on the small fluid element to compare pressure components. As the element shrinks the weight becomes negligible relative to the surface forces.',
      'කුඩා ද්‍රව කොටසක බල තුලනයෙන් විවිධ දිශාවල පීඩන සසඳන්න. ඉතා කුඩා කළ විට බරේ බලපෑම නොගිණිය හැකිය.',
    ],
    [
      'Vessels with equal base areas and liquid depths exert equal bottom pressure. Inclined walls account for differences between the base force and the liquid weight.',
      'එකම ද්‍රව ගැඹුරට පතුලේ පීඩනය සමානය. පතුල් වර්ගඵල සමාන නම් පතුලේ බල සමානය.',
      'Fᵦ = ρghA',
    ],
    [
      'The lower surface of an immersed block receives a greater pressure than its upper surface. The difference gives the weight of displaced liquid.',
      'ගිලුණු කුට්ටියේ පහළ පෘෂ්ඨයේ පීඩනය වැඩිය. පීඩන බල වෙනසින් උඩුකුරු තෙරපුම ලැබේ.',
      'U = ρgA(h₂ − h₁) = ρgV',
    ],
    [
      'Compare the upward force with weight to decide whether a submerged object rises or sinks. A fully immersed rigid body displaces its entire volume.',
      'උඩුකුරු තෙරපුම බරට වැඩි නම් වස්තුව ඉහළ යයි. අඩු නම් ගිලෙයි.',
      'Fₙₑₜ = (ρₗ − ρₛ)Vg',
    ],
    [
      'Record spring balance readings in air, water and the unknown liquid. The loss of apparent weight in each liquid measures its upthrust.',
      'වාතයේ, ජලයේ හා නොදන්නා ද්‍රවයේ දුනු තරාදි පාඨ ගන්න. දෘශ්‍ය බර අඩුව උඩුකුරු තෙරපුමයි.',
      'U = Wₐ − Wₗ',
    ],
    [
      'Divide the weight in air by the loss of weight in water to obtain relative density. Compare two losses for the relative density of a liquid.',
      'වාතයේ බර ජලය තුළ බර අඩුවෙන් බෙදා වස්තුවේ සාපේක්ෂ ඝනත්වය ගන්න.',
      'ρₛ/ρw = Wₐ/(Wₐ − Ww) • ρₗ/ρw = (Wₐ − Wₗ)/(Wₐ − Ww)',
    ],
    [
      'A floating body displaces its own weight of liquid. On tilting, the centre of buoyancy moves to the centre of the new displaced volume.',
      'පාවෙන වස්තුවක් එහි බරට සමාන ද්‍රව බරක් විස්ථාපනය කරයි. ඇල කළ විට උත්ප්ලාවකතා කේන්ද්‍රය මාරු වේ.',
      'Vᵢ/V = ρₛ/ρₗ',
    ],
    [
      'A weighted base lowers the centre of gravity. A stable floating body develops a restoring couple when tilted slightly.',
      'පතුලට බර යෙදීමෙන් ගුරුත්ව කේන්ද්‍රය පහළ යයි. ස්ථායී වස්තුවක් ඇල කළ විට යථාස්ථාපන බල යුග්මයක් ඇති වේ.',
    ],
    [
      'Use the moments of the suspended body about the balance pivot before and after immersion. Upthrust reduces the effective downward force on that arm.',
      'ගිල්වීමට පෙර හා පසු තරාදියේ ධාරය වටා ඝූර්ණ සසඳා උඩුකුරු තෙරපුම ගන්න.',
    ],
    [
      'For a body that floats in water use a sinker to keep it immersed. Subtract the sinker contribution to isolate the displaced water weight.',
      'පාවෙන වස්තුවක් බරක් බැඳ සම්පූර්ණයෙන් ගිල්වන්න. අමතර බරට අදාළ තෙරපුම අඩු කරන්න.',
    ],
    [
      'A hydrometer sinks deeper in a less dense liquid. The weighted bulb keeps the stem upright and the narrow stem magnifies small changes in displaced volume.',
      'අඩු ඝනත්ව ද්‍රවයක ද්‍රවමානය වැඩිපුර ගිලෙයි. පතුලේ බර එය සිරස්ව තබයි.',
    ],
    [
      'At fixed hydrometer mass the displaced volume is inversely proportional to density. The resulting stem scale has unevenly spaced divisions.',
      'ද්‍රවමානයේ ස්කන්ධය නියත බැවින් විස්ථාපිත පරිමාව ඝනත්වයට ප්‍රතිලෝමව සමානුපාතිකය.',
      'ρ = m/(V₀ + Ah)',
    ],
    [
      'Pascal’s principle transmits an applied pressure change throughout a confined liquid. A larger piston area produces a larger output force.',
      'පැස්කල් මූලධර්මය අනුව සිර කළ ද්‍රවයකට දෙන පීඩන වෙනස ද්‍රවය පුරා සම්ප්‍රේෂණය වේ.',
      'F₁/A₁ = F₂/A₂',
    ],
    [
      'A hydraulic lift trades displacement for force. Equal displaced volumes make the small piston travel farther than the load.',
      'ද්‍රව පීඩක එසවුමේ පිස්ටන දෙක විස්ථාපනය කරන පරිමා සමානය. කුඩා පිස්ටනය වැඩි දුරක් යයි.',
      'A₁x₁ = A₂x₂ • F₁x₁ = F₂x₂',
    ],
    [
      'In steady flow the velocity at a fixed point remains constant in time. In turbulent flow the local velocity fluctuates and eddies form.',
      'ස්ථාවර ප්‍රවාහයක එක් ලක්ෂ්‍යයක ප්‍රවේගය කාලය සමඟ නොවෙනස්ය. කැලඹිලි ප්‍රවාහයේ එය වෙනස් වේ.',
    ],
    [
      'A streamline is tangent to the local velocity. Streamlines cannot cross. The volume of incompressible liquid passing each section per second is constant.',
      'ධාරා රේඛාවේ ස්පර්ශකය එතැන ප්‍රවේග දිශාවයි. ධාරා රේඛා එකිනෙක නොකපයි.',
      'Q = Av • A₁v₁ = A₂v₂',
    ],
    [
      'Along a streamline in steady ideal flow the sum of pressure, kinetic energy per volume and gravitational energy per volume remains constant.',
      'බර්නූලි නියමය අනුව පරිපූර්ණ ස්ථාවර ප්‍රවාහයේ ධාරා රේඛාවක් දිගේ ඒකක පරිමාවේ පීඩන, චාලක හා ගුරුත්වජ ශක්ති එකතුව නියතය.',
      'P + ½ρv² + ρgh = constant',
    ],
    [
      'In a horizontal constriction the smaller cross section gives a larger speed and lower static pressure. At the same height the pressure difference equals the kinetic energy density change.',
      'තිරස් නළයේ පටු කොටසේ වේගය වැඩිවී ස්ථිතික පීඩනය අඩු වේ.',
      'P₁ − P₂ = ½ρ(v₂² − v₁²)',
    ],
    [
      'To find the density of a mixture add the masses before dividing by the final volume. For equal volumes without contraction the result is the arithmetic mean.',
      'මිශ්‍රණයේ ඝනත්වය සඳහා මුළු ස්කන්ධය අවසාන පරිමාවෙන් බෙදන්න. පරිමා එකතු වන්නේද බලන්න.',
      'ρ = (ρ₁V₁ + ρ₂V₂)/(V₁ + V₂)',
    ],
    [
      'For equal masses the volumes are inversely proportional to the densities. Substitution gives the harmonic mean density.',
      'සමාන ස්කන්ධවල පරිමා ඝනත්වවලට ප්‍රතිලෝමව සමානුපාතිකය. එම පරිමා එකතු කර මිශ්‍රණයේ ඝනත්වය ගන්න.',
      'ρ = 2ρ₁ρ₂/(ρ₁ + ρ₂)',
    ],
    [
      'For a hollow object distinguish the outer volume from the volume of solid material. The cavity contributes to displacement when sealed.',
      'කුහර සහිත වස්තුවක බාහිර පරිමාවෙන් ඝන ද්‍රව්‍යයේ පරිමාව අඩු කර කුහර පරිමාව ගන්න.',
      'Vₘ = m/ρₘ • V꜀ = Vₒ − Vₘ',
    ],
    [
      'Convert a mercury column reading into a pressure by multiplying density, gravitational acceleration and vertical height.',
      'රසදිය කඳේ උස, රසදිය ඝනත්වය හා ගුරුත්වජ ත්වරණය ගුණ කර පීඩනයට හරවන්න.',
      '760 mm Hg = 0.760 × 13600 × 9.8 Pa ≈ 1.013 × 10⁵ Pa',
    ],
    [
      'For a horizontal water jet the depth below the free surface sets the launch speed. The height of the hole above the ground sets flight time.',
      'තිරස් ජල ධාරාවේ මුල් වේගය සිදුරේ ගැඹුරෙන් ද පියාසර කාලය බිම සිට උසින් ද ලැබේ.',
      'v = √(2gh) • t = √(2y/g) • x = 2√(hy)',
    ],
    [
      'A block floating across the boundary of two liquids displaces some of each. Add their separate buoyant forces before equating the total to weight.',
      'ද්‍රව දෙකක මායිමේ පාවෙන වස්තුවට එක් එක් ද්‍රවයෙන් ලැබෙන තෙරපුම් එකතු කර බරට සමාන කරන්න.',
      'mg = ρ₁gV₁ + ρ₂gV₂',
    ],
    [
      'Compare the displaced volumes before and after adding a load to a float. The extra liquid displaced has the same weight as the added load.',
      'පහුරකට බර එකතු කළ විට වැඩිපුර විස්ථාපිත ජලයේ බර එකතු කළ බරට සමානය.',
      'ΔV = Δm/ρₗ',
    ],
    [
      'For a partly submerged hinged rod place weight at its midpoint and upthrust at the midpoint of the immersed length. Take moments about the hinge.',
      'අර්ධව ගිලුණු ඒකාකාර සන්ධිගත දණ්ඩක බර මැදටත් තෙරපුම ගිලුණු කොටසේ මැදටත් යොදන්න.',
    ],
    [
      'A metal block resting underwater displaces its own volume. In a floating vessel it displaces its weight of water, causing a rise in level.',
      'ගිලුණු ලෝහ කුට්ටිය තම පරිමාවට සමාන ජලයක් ද පාවෙන බඳුනක තැබූ විට තම බරට සමාන ජලයක් ද විස්ථාපනය කරයි.',
      'V₁ = 200 cm³ • V₂ = 25 cm³ • V₃ = 400 cm³ • ΔV = 400 − 225 = 175 cm³',
    ],
    [
      'Floating ice initially displaces its own weight of water. After melting it supplies exactly the same volume, so the water level stays fixed.',
      'ජලයේ පාවෙන අයිස් දිය වූ විට පෙර විස්ථාපිත පරිමාවට සමාන ජලයක් සපයයි. ජල මට්ටම නොවෙනස්ය.',
      'V₁ = m/ρw = V₂',
    ],
    [
      'A dense load carried by ice sinks after melting and displaces less water. A load that continues floating still displaces its weight.',
      'අයිස් මත තිබූ ඝන බරක් දියවීමෙන් පසු ගිලුණොත් විස්ථාපිත ජලය අඩුවී මට්ටම පහළ යයි.',
      'ρₛ > ρw ⇒ mₛ/ρₛ < mₛ/ρw',
    ],
    [
      'Compare pressures at points on the same horizontal line in the connected manometer liquid. Move down a column by adding a pressure head and up by subtracting it.',
      'මානෝමීටරයේ එකම සම්බන්ධිත ද්‍රවයේ එකම තිරස් මට්ටමේ පීඩන සමාන කරන්න.',
      'Pₐ + ρ₁gh₁ = Pᵦ + ρ₂gh₂',
    ],
    [
      'In a U-tube open to the atmosphere at both ends the atmospheric terms cancel. The denser column requires the smaller height.',
      'දෙපස විවෘත යූ නළයේ වායුගෝල පීඩන කැපේ. වැඩි ඝනත්ව ද්‍රව කඳේ උස අඩුය.',
      'ρ₁h₁ = ρ₂h₂',
    ],
    [
      'When the arms have unequal cross sections the two changes in level differ. Equate the volumes transferred between the arms before balancing pressures.',
      'බාහුවල හරස්කඩ අසමාන නම් මට්ටම් වෙනස්වීම් අසමානය. පහළ ගිය හා ඉහළ ගිය පරිමා සමාන කරන්න.',
      'A₁x₁ = A₂x₂',
    ],
    [
      'Use the difference between the heights of the two piezometer columns to obtain the pressure difference along the horizontal pipe.',
      'පීසෝමීටර නළ දෙකේ ද්‍රව උස වෙනසින් එකම මට්ටමේ පීඩන වෙනස සොයන්න.',
      'P₁ − P₂ = ρg(h₁ − h₂)',
    ],
    [
      'Across a smooth pipe contraction the speed rises and the static pressure falls. Both remain constant along each uniform horizontal section.',
      'සුමට තිරස් නළයක් පටුවන විට වේගය වැඩී පීඩනය අඩු වේ. ඒකාකාර කොටස්වල ඒවා නියතය.',
      'v₂/v₁ = A₁/A₂',
    ],
    [
      'In the spray device a fast air stream lowers pressure above the vertical tube. Atmospheric pressure on the reservoir pushes liquid up the tube.',
      'විදින උපකරණයේ වේගවත් වායු ධාරාව නළය ඉහළ පීඩනය අඩු කරයි. වායුගෝල පීඩනය ද්‍රවය ඉහළට තල්ලු කරයි.',
    ],
    [
      'At the threshold of spraying the pressure reduction just supports the liquid column. Combine this condition with the air speed change at the throat.',
      'විදීම ඇරඹෙන සීමාවේ පීඩන අඩුව ද්‍රව කඳ දරා ගැනීමට යන්තම් ප්‍රමාණවත්ය.',
      'ρₗgh = ½ρₐ(v₂² − v₁²)',
    ],
    [
      'For a pipe discharging at a higher level include the rise in gravitational energy. At the open outlet the pressure equals atmospheric pressure.',
      'ඉහළ මට්ටමකට ද්‍රවය පිටකරන නළයේ විභව ශක්ති වැඩිවීම ගන්න. විවෘත අග පීඩනය වායුගෝල පීඩනයයි.',
      'P₁ − Pₐ = ½ρ(v₂² − v₁²) + ρgΔh',
    ],
    [
      'Compare a large tank surface with a small opening. Neglect the surface speed and cancel the equal atmospheric pressures to obtain the efflux speed.',
      'විශාල ටැංකියේ මතුපිට වේගය නොසලකා සිදුරේ හා මතුපිට සමාන පීඩන ඉවත් කර පිටවීමේ වේගය සොයන්න.',
      'v² = 2gh',
    ],
    [
      'In a filled siphon the outlet must be below the source surface for steady discharge. The vertical drop determines the ideal outlet speed.',
      'පිරුණු සයිෆනයක අඛණ්ඩ ගැලීමට පිටවන අග ප්‍රභව ද්‍රව මට්ටමට පහළින් තිබිය යුතුය.',
      'v = √(2gΔh)',
    ],
    [
      'The siphon crest has reduced pressure because of both its height and the moving liquid. Faster airflow above an aerofoil similarly reduces the static pressure.',
      'සයිෆනයේ මුදුනේ උස හා ද්‍රව වේගය නිසා පීඩනය අඩු වේ. වේගය වැඩි වීමෙන් පීඩනය තවත් අඩු වේ.',
      'Pₜ = Pₐ − ρgh − ½ρv²',
    ],
    [
      'Compare upper and lower air speeds at nearly the same height. Multiply the mean pressure difference by the effective wing area to estimate lift.',
      'පියාපතේ ඉහළ හා පහළ වායු වේග සසඳා මධ්‍යන්‍ය පීඩන වෙනස වර්ගඵලයෙන් ගුණ කරන්න.',
      'F = ½ρA(vᵤ² − vₗ²)',
    ],
    [
      'For level flight equate the total upward force to the aircraft weight. Use the combined area of both wings in the pressure calculation.',
      'තිරස් ඒකාකාර පියාසරයේ මුළු එසවුම් බලය යානයේ බරට සමානය. පියාපත් දෙකේම වර්ගඵල ගන්න.',
      'ΔP = mg/A',
    ],
    [
      'A differential manometer connected to a wide section and a throat measures their pressure difference. Include the density difference between the two fluids.',
      'පළල් කොටස හා පටුම කොටස අතර අවකල මානෝමීටරයෙන් මනින පීඩන වෙනසින් ප්‍රවාහය සොයන්න.',
      'ΔP = (ρₘ − ρ)gh • v₁A₁ = v₂A₂',
    ],
    [
      'For a suspended cylinder entering water the spring reading decreases linearly while the balance under the vessel increases equally. Both level off at full immersion.',
      'එල්ලූ සිලින්ඩරය ජලයට ඇතුළු වන විට දුනු තරාදි පාඨය රේඛීයව අඩුවී ජල භාජනය යට තරාදි පාඨය වැඩි වේ.',
      'T = mg − U • ΔR = U = ρgAh',
    ],
    [
      'A cone entering tip first displaces increasingly large layers. For a sphere the change is greatest at the equator and falls to zero at full immersion.',
      'තුඩ මුලින් ගිලෙන කේතුවේ විස්ථාපිත පරිමා වැඩිවීම ක්‍රමයෙන් වැඩේ. ගෝලයේ එම වෙනස මැදදී උපරිමය.',
      'dU/dh = ρgA(h) • T + U = mg',
    ],
  ],
}
