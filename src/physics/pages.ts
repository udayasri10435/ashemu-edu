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
}
