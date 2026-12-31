export const pageNotes: Record<string, [string, string, string?][]> = {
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
