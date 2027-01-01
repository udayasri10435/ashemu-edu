import type { PhysicsBook } from './model.ts'

// Each range starts after the preceding range. Page numbers refer to the supplied scan.
export const books: PhysicsBook[] = [
  {
    id: 'measurement',
    grade: 12,
    title: ['Measurement', 'මිනුම්'],
    notes: [
      [
        1,
        ['What physics studies', 'භෞතික විද්‍යාව හැඳින්වීම'],
        [
          'Physics studies matter, energy and the interactions between them. Observation suggests an explanation. A repeatable experiment tests its predictions using measured quantities. The same approach connects astronomy and mechanics with heat, light, electricity and the study of the atom.',
          'භෞතික විද්‍යාවෙන් පදාර්ථය, ශක්තිය හා ඒවා අතර අන්තර්ක්‍රියා අධ්‍යයනය කෙරේ. නිරීක්ෂණ මත පැහැදිලි කිරීමක් යෝජනා කර ඒ අනුව කළ අනාවැකි නැවත කළ හැකි පරීක්ෂණ හා මිනුම් මගින් පරීක්ෂා කරයි. තාරකා විද්‍යාව, යාන්ත්‍ර විද්‍යාව, තාපය, ආලෝකය, විද්‍යුතය හා පරමාණු අධ්‍යයනයේදී මෙම ක්‍රමය යොදා ගනී.',
        ],
        'Observation → prediction → measurement → comparison • නිරීක්ෂණය → අනාවැකිය → මිනුම → සැසඳීම',
      ],
      [
        2,
        ['Physical quantities and scales', 'භෞතික රාශි හා පරිමාණ'],
        [
          'A measurement compares a quantity with a standard unit. Write the number and the unit together. Powers of ten let us compare the size of a nucleus with distances between galaxies. SI, adopted in 1960, gives laboratories a shared system of units. A nuclear radius is around 10⁻¹⁵ m, while a large galaxy cluster can span around 10²³ m. The ratio of these lengths is about 10³⁸.',
          'මිනුමකදී රාශියක් සම්මත ඒකකයක් සමඟ සසඳයි. අගය සමඟ ඒකකයත් ලියන්න. න්‍යෂ්ටියක අරය වැනි කුඩා දුරක් පවා දහයේ බලවලින් දැක්විය හැක. 1960 දී සම්මත කළ අන්තර්ජාතික ඒකක පද්ධතිය (SI) නිසා ලොව පුරා මිනුම් සැසඳිය හැකිය. පරමාණුක න්‍යෂ්ටියක අරය 10⁻¹⁵ m පමණ වේ. විශාල මන්දාකිණි පොකුරක විශාලත්වය 10²³ m පමණ විය හැකිය. මෙම දිග දෙකේ අනුපාතය 10³⁸ පමණ වේ.',
        ],
        '10⁻¹⁵ m = 1 fm • mₑ ≈ 9.11 × 10⁻³¹ kg • 10²³ / 10⁻¹⁵ = 10³⁸',
      ],
      [
        3,
        ['The seven SI base units', 'SI මූලික ඒකක හත'],
        [
          'Length, mass, time, electric current, thermodynamic temperature, amount of substance and luminous intensity each have a base unit. A plane angle is arc length divided by radius, a solid angle is area on a sphere divided by radius squared. The corresponding units are metre, kilogram, second, ampere, kelvin, mole and candela. Radian and steradian are the names for the units of plane angle and solid angle.',
          'දිග, ස්කන්ධය, කාලය, විද්‍යුත් ධාරාව, තාපගතික උෂ්ණත්වය, ද්‍රව්‍ය ප්‍රමාණය සහ දීප්ත තීව්‍රතාව සඳහා පිළිවෙළින් පහත ඒකක යොදයි. කෝණය චාප දිග හා අරය අතර අනුපාතයයි. මෙම මූලික ඒකක පිළිවෙළින් මීටරය, කිලෝග්‍රෑමය, තත්පරය, ඇම්පියරය, කෙල්විනය, මවුලය හා කැන්ඩෙලාව වේ. තල කෝණය රේඩියනවලින් ද ඝන කෝණය ස්ටෙරේඩියනවලින් ද මනියි.',
        ],
        'm · kg · s · A · K · mol · cd • θ = s/r (rad) • Ω = A/r² (sr)',
      ],
      [
        4,
        ['Derived units', 'ව්‍යුත්පන්න ඒකක'],
        [
          'Form units by substituting the units of each quantity into its defining equation. Force is mass times acceleration, pressure is force per area, energy is force times distance along the force and power is energy per time. Area is length times width. Multiply by height to get volume. Divide mass by volume for density, displacement by elapsed time for average velocity, and velocity change by elapsed time for average acceleration. Momentum is mass times velocity. Conductance, inductance and capacitance are measured in siemens, henries and farads.',
          'සමීකරණයට මූලික ඒකක ආදේශ කර ව්‍යුත්පන්න ඒකක සොයන්න. පීඩනය සඳහා බලය වර්ගඵලයෙන් ද ජවය සඳහා ශක්තිය කාලයෙන් ද බෙදන්න. දිග පළලින් ගුණ කර වර්ගඵලයත් එය උසින් ගුණ කර පරිමාවත් ලැබේ. ස්කන්ධය පරිමාවෙන් බෙදූ විට ඝනත්වය ලැබේ. විස්ථාපනය කාලයෙන් බෙදා මධ්‍යන්‍ය ප්‍රවේගය ද ප්‍රවේග වෙනස කාලයෙන් බෙදා මධ්‍යන්‍ය ත්වරණය ද සොයන්න. ගම්‍යතාව ස්කන්ධය හා ප්‍රවේගයෙහි ගුණිතයයි. සන්නායකතාව, ප්‍රේරකතාව හා ධාරිතාව මනින ඒකක පිළිවෙළින් සීමන්ස්, හෙන්රි හා ෆැරඩ් වේ.',
        ],
        'm² · m³ · kg m⁻³ · m s⁻¹ · m s⁻² · kg m s⁻¹ • N = kg m s⁻² • Pa = kg m⁻¹ s⁻² • J = kg m² s⁻² • W = J s⁻¹ • C = A s • V = J C⁻¹ • Ω = V A⁻¹ • Hz = s⁻¹ • S = Ω⁻¹ • H = V s A⁻¹ • F = C V⁻¹',
      ],
      [
        5,
        ['Prefixes and ratios', 'උපසර්ග හා අනුපාත'],
        [
          'Magnetic flux is measured in webers and flux density in teslas. Ratios such as strain, relative density and refractive index have no dimensions. Case matters when using prefixes. Relative density, refractive index, relative permittivity and relative permeability are ratios of like quantities. Their units cancel. The prefix symbols are case sensitive. A milliwatt is one thousandth of a watt while a megawatt is one million watts.',
          'චුම්බක ස්‍රාවයේ ඒකකය වෙබර් ය. ස්‍රාව ඝනත්වයේ ඒකකය ටෙස්ලා ය. වික්‍රියාව, සාපේක්ෂ ඝනත්වය හා වර්තනාංකය මාන රහිතය. උපසර්ගවල කැපිටල් හා සිම්පල් අකුරු වෙන්කර හඳුනාගන්න. සාපේක්ෂ ඝනත්වය, වර්තනාංකය, සාපේක්ෂ පාරවේද්‍යතාව හා සාපේක්ෂ පාරගම්‍යතාව සමාන වර්ගයේ රාශි දෙකක අනුපාත නිසා ඒකක නැත. උපසර්ගවල කැපිටල් හා සිම්පල් අකුරු වෙනස්ය. මිලිවොට් එකක් වොට් එකකින් දහසෙන් කොටසකි. මෙගාවොට් එකක් වොට් මිලියනයකි.',
        ],
        'Wb = V s • T = Wb m⁻² • c 10⁻² · m 10⁻³ · μ 10⁻⁶ · n 10⁻⁹ · p 10⁻¹² · f 10⁻¹⁵ · a 10⁻¹⁸ • k 10³ · M 10⁶ · G 10⁹ · T 10¹² · P 10¹⁵ · E 10¹⁸',
      ],
      [
        6,
        ['Dimensions in mechanics', 'යාන්ත්‍ර විද්‍යාවේ මාන'],
        [
          'Express a mechanical quantity in powers of mass M, length L and time T. Changing from metres to centimetres changes the numerical value, while the dimension stays L. An area contains two length factors and a volume contains three. Each division by a time interval subtracts one from the power of T. An electrical calculation may also need the current dimension I.',
          'යාන්ත්‍රික රාශි ස්කන්ධය M, දිග L හා කාලය T යන මානවල බල ලෙස දක්වන්න. මීටරවලින් සෙන්ටිමීටරවලට මාරු කළ විට සංඛ්‍යාත්මක අගය වෙනස් වුවත් දිගෙහි මානය L ම වේ. වර්ගඵලයෙහි දිග සාධක දෙකකි. පරිමාවෙහි තුනකි. කාලයෙන් බෙදන සෑම විටම T හි දර්ශකයෙන් එකක් අඩු වේ. විද්‍යුත් ගණනයකදී ධාරාවේ මානය I ද අවශ්‍ය විය හැකිය.',
        ],
        '[A] = L × L = L² • [V] = L² × L = L³ • [v] = L/T = LT⁻¹ • [a] = LT⁻¹/T = LT⁻²',
      ],
      [
        7,
        ['Dimensional homogeneity', 'මාන සමජාතීයතාව'],
        [
          'Represent mass, length and time by M, L and T. Terms added in a valid equation must have identical dimensions. Matching dimensions cannot establish a numerical factor or prove the law. Multiplying force by displacement gives the dimensions of work and dividing work by time gives those of power. Impulse has the same dimensions as momentum. Divide force by area for pressure.',
          'ස්කන්ධය, දිග හා කාලය සඳහා M, L හා T යොදන්න. එකතු කරන සියලු පදවල මාන සමාන විය යුතුය. මාන ගැළපීමෙන් සංඛ්‍යාත්මක නියතය තීරණය කළ නොහැක. බලය විස්ථාපනයෙන් ගුණ කළ විට කාර්යයේ මාන ලැබේ. කාර්යය කාලයෙන් බෙදූ විට ක්ෂමතාවේ මාන ලැබේ. ආවේගයේ හා ගම්‍යතාවේ මාන සමානය. පීඩනය සඳහා බලය වර්ගඵලයෙන් බෙදන්න.',
        ],
        '[v] = LT⁻¹ • [a] = LT⁻² • [p] = MLT⁻¹ • [F] = MLT⁻² • [P] = ML⁻¹T⁻² • [ρ] = ML⁻³ • [W] = ML²T⁻² • [W/t] = ML²T⁻³ • [FΔt] = MLT⁻¹',
      ],
      [
        8,
        ['Speed and acceleration conversions', 'වේගය හා ත්වරණය පරිවර්තනය'],
        [
          'Replace each kilometre by 1,000 metres and each hour by 3,600 seconds. For acceleration the time factor appears twice.',
          'කිලෝමීටරයකට මීටර 1000 ක් හා පැයකට තත්පර 3600 ක් ආදේශ කරන්න. ත්වරණයේදී කාල පරිවර්තන සාධකය වර්ග කරන්න.',
        ],
        '54 km h⁻¹ × 5/18 = 15 m s⁻¹ • 7200 km h⁻² = (7200 × 1000 / 3600²) m s⁻² ≈ 0.556 m s⁻²',
      ],
      [
        9,
        ['Density and momentum', 'ඝනත්වය හා ගම්‍යතාව'],
        [
          'One cubic metre contains a million cubic centimetres. For momentum, convert both mass and length before multiplying.',
          'ඝන මීටරයක ඝන සෙන්ටිමීටර මිලියනයකි. ගම්‍යතාව සඳහා ස්කන්ධය හා දිග යන දෙකෙහිම ඒකක මාරු කරන්න.',
        ],
        '2500 kg m⁻³ = 2500 × 10³/10⁶ g cm⁻³ = 2.5 g cm⁻³ • 1000 g cm s⁻¹ = 1000 × 10⁻³ × 10⁻² kg m s⁻¹ = 0.01 kg m s⁻¹',
      ],
      [
        10,
        ['Simple pendulum', 'සරල අවලම්බය'],
        [
          'Assume the period depends on length, mass and gravity. Matching powers eliminates mass. For small swings the dimensionless constant is 2π, obtained from the equation of motion.',
          'ආවර්ත කාලය දිග, ස්කන්ධය හා ගුරුත්වජ ත්වරණය මත රඳා පවතී යැයි ගනිමු. මාන සසඳන විට ස්කන්ධයේ බලය ශූන්‍ය වේ. කුඩා දෝලන සඳහා නියතය 2π වේ.',
        ],
        'T = kℓˣmʸgᶻ • −2z = 1, x + z = 0, y = 0 • x = ½, y = 0, z = −½ • T = k√(ℓ/g) • T = 2π√(ℓ/g)',
      ],
      [
        11,
        ['Speed of a wave on a string', 'තන්තුවක තරංග වේගය'],
        [
          'Let the speed depend on tension F, length ℓ and total mass m of a uniform string. Equating the exponents gives ½, ½ and −½ respectively. The mass per unit length is μ.',
          'ඒකාකාර තන්තුවේ ආතතිය, දිග හා ස්කන්ධය සඳහා මාන සසඳන විට පිළිවෙළින් ½, ½ හා −½ ලැබේ. ඒකක දිගක ස්කන්ධය μ වේ.',
        ],
        'v = kFˣℓʸmᶻ • −2x = −1, x + y = 1, x + z = 0 • x = ½, y = ½, z = −½ • μ = m/ℓ • v = √(Fℓ/m) = √(F/μ)',
      ],
      [
        12,
        ['Sound in a gas', 'වායුවක ධ්වනි වේගය'],
        [
          'Pressure divided by density has the dimensions of speed squared. Matching exponents gives the square root dependence. For adiabatic waves in an ideal gas the remaining factor is √γ.',
          'පීඩනය ඝනත්වයෙන් බෙදූ විට වේගයේ වර්ගයේ මාන ලැබේ. එබැවින් ධ්වනි වේගය එම අනුපාතයේ වර්ගමූලයට සමානුපාතිකය. පරිපූර්ණ වායුවක විශිෂ්ට තාප ධාරිතා අනුපාතය γ වේ.',
        ],
        'v = kPˣρʸ • −2x = −1, x + y = 0 • −x − 3y = 1 • x = ½, y = −½ • v = k√(P/ρ) • v = √(γP/ρ)',
      ],
    ],
  },
  {
    id: 'mechanics-2',
    grade: 12,
    title: ['Mechanics 2 · Forces and energy', 'යාන්ත්‍ර විද්‍යාව 2 · බල හා ශක්තිය'],
    notes: [
      [
        3,
        ['Gravitational mass and weight', 'ගුරුත්වාකර්ෂණ ස්කන්ධය හා බර'],
        [
          'Gravitational mass determines the gravitational attraction between two bodies at a given distance. Compare weights at the same place to compare masses. Moving an object to a place with a different gravitational field changes its weight while the mass stays the same. Report mass in kilograms and weight in newtons.',
          'නියත දුරකින් ඇති වස්තු දෙකක් අතර ගුරුත්වාකර්ෂණ බලය ඒවායේ ගුරුත්වාකර්ෂණ ස්කන්ධ මත රඳා පවතී. ස්කන්ධ සැසඳීමට එකම ස්ථානයේදී බර සසඳන්න. ගුරුත්වාකර්ෂණ ක්ෂේත්‍ර තීව්‍රතාව වෙනස් ස්ථානයකට වස්තුව ගෙන ගිය විට බර වෙනස් වුවත් ස්කන්ධය නියතය. ස්කන්ධය කිලෝග්‍රෑම්වලින් ද බර නිව්ටන්වලින් ද දක්වන්න.',
        ],
        'F = Gm₁m₂/r² • W = mg • W₁/W₂ = m₁/m₂',
      ],
      [
        4,
        ['Inertial mass', 'අවස්ථිතික ස්කන්ධය'],
        [
          'Inertia is the tendency of an object to retain its state of rest or uniform straight-line motion. Its inertial mass measures the resistance to acceleration. Apply the same resultant force to two bodies. The one that accelerates less has the greater inertial mass.',
          'වස්තුවක් තම නිශ්චලතාව හෝ ඒකාකාර සරල රේඛීය චලිතය පවත්වා ගැනීමට දක්වන නැඹුරුව අවස්ථිතියයි. ත්වරණයක් ඇති කිරීමට දක්වන ප්‍රතිරෝධය අවස්ථිතික ස්කන්ධයෙන් මැනේ. වස්තු දෙකකට එකම සම්ප්‍රයුක්ත බලය යොදන්න. අඩු ත්වරණයක් ලබන වස්තුවේ අවස්ථිතික ස්කන්ධය වැඩිය.',
        ],
        'm = F/a • F = m₁a₁ = m₂a₂ ⇒ m₁/m₂ = a₂/a₁',
      ],
      [
        5,
        ['Calibrating an inertia balance', 'අවස්ථිති තුලාවක් ක්‍රමාංකනය කිරීම'],
        [
          'Clamp one end of the flexible strips to the bench. Fix known masses in turn to the free platform, displace it sideways by a small distance and release it. Time 20 complete oscillations to reduce timing error. Plot the square of the period against added mass. For an unknown load, measure its period and read its mass from the calibration line. A nonzero intercept accounts for the effective mass of the platform.',
          'නම්‍යශීලී පටිවල එක් කෙළවරක් මේසයට තදින් සවි කරන්න. නිදහස් කෙළවරේ තැටියට දන්නා ස්කන්ධ එක බැගින් සවි කර තැටිය පැත්තකට මඳක් ඇද අතහරින්න. කාල මිනුමේ දෝෂය අඩු කිරීමට සම්පූර්ණ දෝලන 20 ක කාලය මනින්න. එකතු කළ ස්කන්ධයට එරෙහිව ආවර්ත කාලයේ වර්ගය ප්‍රස්තාරගත කරන්න. නොදන්නා ස්කන්ධයකටත් එලෙස ආවර්ත කාලය මැන ප්‍රස්තාරයෙන් ස්කන්ධය කියවන්න. අන්තඃඛණ්ඩය ශූන්‍ය නොවේ නම් තැටියේ සඵල ස්කන්ධය සලකන්න.',
        ],
        'T = t₂₀/20 • T² = (4π²/k)(m + m₀) • m = kT²/(4π²) − m₀',
      ],
      [
        6,
        ['Inertia and Newton’s first law', 'අවස්ථිතිය හා නිව්ටන්ගේ පළමු නියමය'],
        [
          'In an inertial frame zero net force leaves velocity unchanged. A trolley on a smooth track keeps moving after the push stops. At fixed mass a graph of acceleration against resultant force passes through the origin. In Galileo’s two-incline experiment, a rolling ball tends to regain its release height. Reducing the second slope increases the distance needed to reach that height. A frictionless horizontal track is the limiting case. The ball continues with constant momentum.',
          'අවස්ථිතික රාමුවක සම්ප්‍රයුක්ත බලය ශූන්‍ය නම් ප්‍රවේගය වෙනස් නොවේ. සුමට පථයක කරත්තය තල්ලු කිරීම නැවැත්වූ පසුවත් චලනය වේ. ස්කන්ධය නියත විට ත්වරණය බලයට සමානුපාතිකය. ගැලීලියෝගේ ආනත තල දෙකේ පරීක්ෂණයේදී බෝලය මුලින් මුදාහැරි උසට යළි ළඟා වීමට නැඹුරු වේ. දෙවන තලයේ ආනතිය අඩු කළ විට ඒ උසට ළඟා වීමට ගමන් කළ යුතු දුර වැඩි වේ. සීමා අවස්ථාවේදී ඝර්ෂණ රහිත තිරස් තලයක් මත බෝලය නියත ගම්‍යතාවකින් ගමන් කරයි.',
        ],
        'ΣF = 0 ⇒ a = 0 • a/F = 1/m • p = mv • Δp = 0',
      ],
      [
        9,
        ['Momentum and the second law', 'ගම්‍යතාව හා දෙවන නියමය'],
        [
          'Momentum points along velocity. The net external force is the rate at which momentum changes. Divide the change by elapsed time for the mean force.',
          'ගම්‍යතාවේ දිශාව ප්‍රවේගයේ දිශාවයි. බාහිර සම්ප්‍රයුක්ත බලය ගම්‍යතාව වෙනස් වීමේ ශීඝ්‍රතාවයි. ගම්‍යතා වෙනස කාලයෙන් බෙදා මධ්‍යන්‍ය බලය සොයන්න.',
        ],
        'p = mv • ΣF = dp/dt • F̄ = m(v − u)/Δt',
      ],
      [
        11,
        ['Reading motion graphs', 'චලිත ප්‍රස්තාර කියවීම'],
        [
          'The slope of momentum against time gives force. A horizontal line means constant momentum. The signed area below a force–time curve gives the momentum change.',
          'ගම්‍යතා කාල ප්‍රස්තාරයේ අනුක්‍රමණය බලයයි. තිරස් රේඛාවක ගම්‍යතාව නියතය. බල කාල ප්‍රස්තාරයේ ලකුණ සහිත වර්ගඵලය ගම්‍යතා වෙනසයි.',
        ],
        'Δp = ∫F dt • 4 N × 3 s = 12 N s',
      ],
      [
        14,
        ['Interaction pairs', 'ක්‍රියා ප්‍රතික්‍රියා යුගල'],
        [
          'Two interacting bodies exert equal and opposite forces on one another. Put them on separate free-body diagrams. The weight of a box and the table’s reaction both act on the box and belong to different pairs.',
          'එකිනෙක මත වස්තු දෙකක් යොදන බල විශාලත්වයෙන් සමාන හා දිශාවෙන් විරුද්ධය. පෙට්ටියේ බර හා මේසයෙන් එය මත යෙදෙන ප්‍රතික්‍රියාව එකම වස්තුව මත ක්‍රියා කරන බැවින් එවැනි යුගලයක් නොවේ.',
        ],
        'F₁₂ = −F₂₁',
      ],
      [
        18,
        ['Isolated systems and recoil', 'හුදකලා පද්ධති හා පසුබැස්ම'],
        [
          'When external impulse is negligible internal forces redistribute momentum. For two bodies released from rest the lighter one recoils faster. Assign one positive direction throughout.',
          'බාහිර ආවේගය නොසලකා හැකි විට මුළු ගම්‍යතාව සංස්ථිතිකය. නිශ්චලව තිබී වෙන්වන වස්තු දෙකක සැහැල්ලු වස්තුවේ වේගය වැඩිය. එකම ධන දිශාවක් භාවිත කරන්න.',
        ],
        'm₁u₁ + m₂u₂ = m₁v₁ + m₂v₂ • v₂ = −m₁v₁/m₂',
      ],
      [
        24,
        ['Changes in direction', 'දිශාව වෙනස් වීම'],
        [
          'Subtract initial momentum as a vector. In a rebound the perpendicular velocity changes sign. A right-angle turn at unchanged speed still requires impulse.',
          'ආරම්භක ගම්‍යතාව දෛශිකයක් ලෙස අඩු කරන්න. පරාවර්තනයේදී ලම්බ ප්‍රවේග සංරචකයේ ලකුණ මාරු වේ. නියත වේගයෙන් සෘජු කෝණයකින් හැරීමටත් ආවේගයක් අවශ්‍යය.',
        ],
        'Δpₓ = m(vₓ − uₓ) • 90° ⇒ Δp magnitude = √2 mv',
      ],
      [
        27,
        ['Resolving applied forces', 'යෙදූ බල විභේදනය'],
        [
          'Resolve a pull into components along and normal to the surface. An upward component reduces contact pressure. On a slope resolve weight along the plane and perpendicular to it.',
          'ඇදීම පෘෂ්ඨයට සමාන්තරව හා ලම්බව විභේදනය කරන්න. ඉහළට ඇති සංරචකය අභිලම්බ ප්‍රතික්‍රියාව අඩු කරයි. ආනත තලයක බර තලය දිගේ හා එයට ලම්බව විභේදනය කරන්න.',
        ],
        'Fₓ = F cos θ • R = mg − F sin θ • mg sin α, mg cos α',
      ],
      [
        31,
        ['Lifts and apparent weight', 'සෝපාන හා දෘශ්‍ය බර'],
        [
          'A scale reads normal reaction. It rises when the lift accelerates upwards and falls when acceleration is downwards. In free fall the contact force vanishes even though gravity still acts.',
          'තරාදියෙන් මැනෙන්නේ අභිලම්බ ප්‍රතික්‍රියාවයි. ඉහළට ත්වරණය වන විට පාඨාංකය වැඩි වේ. පහළට ත්වරණයේදී එය අඩු වේ. නිදහස් වැටීමේදී පාඨාංකය ශූන්‍ය වේ.',
        ],
        'R − mg = ma • R = m(g ± a) • a↓ = g ⇒ R = 0',
      ],
      [
        35,
        ['Bodies in contact', 'ස්පර්ශව ඇති වස්තු'],
        [
          'Treat touching blocks as one system to get their common acceleration. Then isolate the block driven only by the contact force. Reversing the push changes the contact force for unequal masses.',
          'පොදු ත්වරණය සෙවීමට කුට්ටි එකම පද්ධතියක් ලෙස ගන්න. අනතුරුව ස්පර්ශ බලයෙන් පමණක් ත්වරණය වන කුට්ටිය වෙන් කර සලකන්න.',
        ],
        'a = F/(m₁ + m₂) • F₁₂ = m₂a',
      ],
      [
        39,
        ['Connected particles', 'සම්බන්ධිත අංශු'],
        [
          'A taut inextensible string constrains the motion. For a light string passing over a smooth fixed pulley use the same tension on both sides. Write an equation for each body before eliminating tension.',
          'සැහැල්ලු නොඇදෙන තන්තුවක් සුමට ස්ථිර කප්පියක් මතින් යන විට දෙපස ආතතිය සමානය. වස්තු දෙකට වෙන වෙනම සමීකරණ ලියා ආතතිය ඉවත් කරන්න.',
        ],
        'T = m₁a • m₂g − T = m₂a • a = m₂g/(m₁ + m₂)',
      ],
      [
        43,
        ['Two suspended masses', 'එල්ලූ ස්කන්ධ දෙකක්'],
        [
          'The difference between the weights drives the combined mass. For a heavier mass M descending and a lighter mass m rising, tension lies between the two weights.',
          'බර දෙකේ වෙනස සමස්ත ස්කන්ධය ත්වරණය කරයි. වැඩි ස්කන්ධය පහළටත් අඩු ස්කන්ධය ඉහළටත් යයි. ආතතිය බර දෙක අතර අගයකි.',
        ],
        'Mg − T = Ma • T − mg = ma • a = g(M − m)/(M + m)',
      ],
      [
        47,
        ['Inclines and movable pulleys', 'ආනත තල හා චල කප්පි'],
        [
          'Compare the hanging weight with the component down the slope. For a movable pulley count the supporting strands and differentiate the fixed string length to relate speeds.',
          'එල්ලූ බර හා තලය දිගේ පහළට ඇති බර සංරචකය සසඳන්න. චල කප්පියක් දරන තන්තු කොටස් ගණන් කර මුළු දිග නියත බවෙන් ප්‍රවේග සම්බන්ධය ගන්න.',
        ],
        'F = Mg − mg sin θ • 2T − Mg = Ma • vₑ = 2vₚ',
      ],
      [
        51,
        ['Tension along a rope', 'කඹයක් දිගේ ආතතිය'],
        [
          'A massive rope needs force to accelerate its own segments. At a cut, draw the forces on the part beyond the cut. A stationary vertical uniform rope has greatest tension at the top.',
          'ස්කන්ධයක් ඇති කඹයක කොටස් ත්වරණයට බලයක් අවශ්‍යය. කැපුමකින් ඔබ්බෙහි කොටසට බල සටහන අඳින්න. නිශ්චලව එල්ලෙන කඹයේ උපරිම ආතතිය ඉහළ කෙළවරේය.',
        ],
        'T = λxg • λ = m/L',
      ],
      [
        54,
        ['Momentum carried by a stream', 'ප්‍රවාහයක් ගෙන යන ගම්‍යතාව'],
        [
          'Find the mass arriving per second and multiply by its change of velocity. A jet stopped by a plate loses all normal momentum. Reversing the jet at the same speed doubles that force.',
          'තත්පරයකදී වැදෙන ස්කන්ධය ප්‍රවේග වෙනසින් ගුණ කරන්න. තහඩුවෙන් නවතින ජල පහරක ලම්බ ගම්‍යතාව නැති වේ. එම වේගයෙන්ම ආපසු හැරේ නම් බලය දෙගුණ වේ.',
        ],
        'ṁ = ρAv • F = ṁΔv • Fₛₜₒₚ = ρAv²',
      ],
      [
        58,
        ['Impulse from areas', 'වර්ගඵලයෙන් ආවේගය'],
        [
          'Split a force pulse into rectangles and triangles. Subtract areas below the time axis. Divide total impulse by duration to replace a varying force with its average.',
          'බල ස්පන්දය සෘජුකෝණාස්‍ර හා ත්‍රිකෝණවලට බෙදන්න. කාල අක්ෂයට පහළ වර්ගඵල අඩු කරන්න. මුළු ආවේගය කාලයෙන් බෙදා මධ්‍යන්‍ය බලය ගන්න.',
        ],
        'J = Δp • J△ = ½FₘₐₓΔt • F̄ = J/Δt',
      ],
      [
        62,
        ['Impact and stopping time', 'ගැටීම හා නැවැත්වීමේ කාලය'],
        [
          'For a bouncing ball choose upwards as positive. The incoming speed contributes positively to the magnitude of the change. Include the downward impulse of weight if contact lasts appreciably.',
          'පන්දුවක් පිම්මේදී ඉහළ දිශාව ධන ගන්න. පහළට එන ප්‍රවේගය ඍණ බැවින් වේග දෙක එකතු වේ. ස්පර්ශ කාලය සැලකිය යුතු නම් බරෙහි ආවේගයද ඇතුළත් කරන්න.',
        ],
        '(R̄ − mg)Δt = m(v + u)',
      ],
      [
        68,
        ['Collisions in two dimensions', 'ද්විමාන ගැටුම්'],
        [
          'Conserve total momentum separately on two perpendicular axes. If the bodies stick their common velocity follows from the total momentum. Test kinetic energy separately.',
          'ලම්බ අක්ෂ දෙකක් ඔස්සේ වෙන වෙනම ගම්‍යතාව සංස්ථිති නියමය යොදන්න. වස්තු එක් වී ගමන් කරයි නම් මුළු ගම්‍යතාවෙන් පොදු ප්‍රවේගය ගන්න. චාලක ශක්තිය වෙනම පරීක්ෂා කරන්න.',
        ],
        'Vₓ = Σpₓ/Σm • Vᵧ = Σpᵧ/Σm • V² = Vₓ² + Vᵧ²',
      ],
      [
        69,
        ['Fragments in flight', 'ගුවනේදී වෙන්වන කොටස්'],
        [
          'During a very brief explosion the gravitational impulse is small. The centre of mass follows the original projectile path while internal forces separate the fragments.',
          'ඉතා කෙටි පිපිරීමකදී ගුරුත්ව ආවේගය ඉතා කුඩාය. කැබලි වෙන් වුවද ඒවායේ ස්කන්ධ කේන්ද්‍රය මුල් ප්‍රක්ෂිප්ත පථයේ ගමන් කරයි.',
        ],
        'Mx꜀ = m₁x₁ + m₂x₂',
      ],
      [
        70,
        ['From fragments to force balance', 'කැබලිවල චලිතය හා බල සමතුලිතතාව'],
        [
          'When a projectile breaks apart at the highest point, use the horizontal momentum just before the break to find the speed of the moving piece if the other loses all horizontal speed. In a separate equilibrium problem, draw the forces on one stationary object. A string supplies tension or a level surface supplies a normal reaction. Static friction balances a horizontal pull up to its limiting value.',
          'ප්‍රක්ෂිප්තයක් ඉහළම ලක්ෂ්‍යයේදී දෙකට කැඩී එක් කැබැල්ලක තිරස් වේගය ශූන්‍ය වූ විට අනෙක් කැබැල්ලේ වේගය සෙවීමට කැඩීමට පෙර තිරස් ගම්‍යතාව යොදන්න. වෙනත් සමතුලිතතා ගැටලුවකදී නිශ්චල වස්තුව මත ක්‍රියා කරන බල අඳින්න. එල්ලූ වස්තුවේ බර තන්තුවේ ආතතියෙන් ද, තිරස් තලයක තැබූ වස්තුවේ බර අභිලම්බ ප්‍රතික්‍රියාවෙන් ද තුලනය වේ. සීමාකාරී අගය දක්වා ස්ථිතික ඝර්ෂණය තිරස් ඇදීම තුලනය කරයි.',
        ],
        '(m₁ + m₂)uₓ = m₂v₂ₓ • T = mg • R = mg • f = P ≤ μₛR',
      ],
      [
        74,
        ['Static and kinetic friction', 'ස්ථිතික හා ගතික ඝර්ෂණය'],
        [
          'Friction opposes actual or impending relative sliding. Static friction follows the applied force up to limiting friction. Once sliding begins use the kinetic coefficient.',
          'ඝර්ෂණය සාපේක්ෂ ලිස්සීමට හෝ ලිස්සීමේ ප්‍රවණතාවට විරුද්ධය. ස්ථිතික ඝර්ෂණය සීමාකාරී අගය දක්වා වෙනස් වේ. ලිස්සන විට ගතික ඝර්ෂණ සංගුණකය යොදන්න.',
        ],
        '0 ≤ fₛ ≤ μₛR • fₖ = μₖR',
      ],
      [
        80,
        ['Pulling and pushing on rough surfaces', 'රළු පෘෂ්ඨ මත ඇදීම හා තල්ලු කිරීම'],
        [
          'An oblique pull changes the normal reaction and the maximum friction. Find the reaction first. While sliding, subtract friction from the horizontal drive.',
          'ඇලව යොදන බලයක් අභිලම්බ ප්‍රතික්‍රියාවත් උපරිම ඝර්ෂණයත් වෙනස් කරයි. පළමුව ප්‍රතික්‍රියාව සොයන්න. ලිස්සන විට තිරස් බලයෙන් ඝර්ෂණය අඩු කරන්න.',
        ],
        'R = mg ∓ F sin θ • ma = F cos θ − μₖR',
      ],
      [
        86,
        ['Angle of repose', 'ලිස්සීම ඇරඹෙන ආනතිය'],
        [
          'At the threshold of sliding down a slope the downhill component equals limiting friction. After release the acceleration down the plane depends on kinetic friction.',
          'පහළට ලිස්සීමට ආසන්න විට තලය දිගේ බර සංරචකය සීමාකාරී ඝර්ෂණයට සමානය. ලිස්සන විට ත්වරණයට ගතික ඝර්ෂණය බලපායි.',
        ],
        'mg sin θ = μₛmg cos θ • tan θ = μₛ • a = g(sin θ − μₖ cos θ)',
      ],
      [
        91,
        ['Blocks moving together', 'එකට චලනය වන කුට්ටි'],
        [
          'For a block on an accelerating platform, static friction can provide the acceleration. Compare the required friction with the limit before assuming that the blocks slide.',
          'ත්වරණය වන පුවරුවක් මත කුට්ටියට ත්වරණය ලබා දිය හැක්කේ ස්ථිතික ඝර්ෂණයෙනි. ලිස්සන බව උපකල්පනයට පෙර අවශ්‍ය බලය සීමාකාරී අගය සමඟ සසඳන්න.',
        ],
        'ma ≤ μₛmg ⇒ a ≤ μₛg',
      ],
      [
        96,
        ['Work and power', 'කාර්යය හා ජවය'],
        [
          'Work is the component of force along displacement multiplied by displacement. A perpendicular force does no work. Power measures the rate of energy transfer. An ideal pulley trades force for distance.',
          'විස්ථාපනය දිගේ බල සංරචකය හා විස්ථාපනයේ ගුණිතය කාර්යයයි. ලම්බ බලයෙන් කාර්යයක් සිදු නොවේ. කාර්යය කිරීමේ ශීඝ්‍රතාව ජවයයි.',
        ],
        'W = Fs cos θ • P = W/t • P = Fv cos θ • 1 W = 1 J s⁻¹',
      ],
      [
        99,
        ['Springs and variable force', 'දුනු හා විචල්‍ය බල'],
        [
          'The signed area on a force–displacement graph gives work. For a Hookean spring the graph is a straight line through the origin. Its triangular area gives stored elastic energy.',
          'බල විස්ථාපන ප්‍රස්තාරයේ වර්ගඵලයෙන් කාර්යය ලැබේ. හුක් නියමයට අනුව දුන්නක ප්‍රස්තාරය මූලය හරහා යන සරල රේඛාවකි. ත්‍රිකෝණයේ වර්ගඵලය ප්‍රත්‍යාස්ථ විභව ශක්තියයි.',
        ],
        'W = ∫F dx • F = kx • U = ½kx²',
      ],
      [
        104,
        ['Kinetic and gravitational energy', 'චාලක හා ගුරුත්වජ විභව ශක්ති'],
        [
          'Net work equals the increase of kinetic energy. Near Earth a rise in height increases gravitational potential energy linearly. In free fall the loss of potential energy appears as kinetic energy.',
          'සම්ප්‍රයුක්ත බලය කරන කාර්යය චාලක ශක්ති වැඩිවීමයි. පෘථිවිය ආසන්නයේ විභව ශක්ති වෙනස උස වෙනසට සමානුපාතිකය. නිදහසේ වැටෙන විට එය චාලක ශක්තිය බවට හැරේ.',
        ],
        'Wₙₑₜ = ½m(v² − u²) • ΔU = mgΔh • K + U = constant',
      ],
      [
        108,
        ['Energy along a path', 'පථය ඔස්සේ ශක්තිය'],
        [
          'At a projectile’s highest point the horizontal speed remains. For a pendulum released from rest the loss of gravitational energy fixes its speed at the bottom. An ideal compressed spring can launch a mass.',
          'ප්‍රක්ෂිප්තයක ඉහළම ලක්ෂ්‍යයේ තිරස් වේගය පවතී. නිශ්චලතාවෙන් මුදාහළ අවලම්බයක පහළ වේගය විභව ශක්ති අඩුවීමෙන් ලැබේ. සම්පීඩිත දුන්නකින් ස්කන්ධයක් ප්‍රක්ෂේපණය කළ හැක.',
        ],
        'h = ℓ(1 − cos θ) • v² = 2gh • ½kx² = ½mv²',
      ],
      [
        114,
        ['Work against resistance', 'ප්‍රතිරෝධයට එරෙහි කාර්යය'],
        [
          'Subtract energy dissipated by friction from work supplied. With a constant braking force, doubling the initial speed quadruples the stopping distance.',
          'සැපයූ කාර්යයෙන් ඝර්ෂණයට වැයවූ ශක්තිය අඩු කරන්න. නියත තිරිංග බලයකදී ආරම්භක වේගය දෙගුණ කළ විට නවතින දුර සිව්ගුණ වේ.',
        ],
        'Wᵢₙ = ΔK + ΔU + fs • s = mu²/(2f)',
      ],
      [
        120,
        ['Lifting and efficiency', 'එසවීම හා කාර්යක්ෂමතාව'],
        [
          'For a load raised steadily, useful power is weight times vertical speed. Divide useful output by input for efficiency. For constant power the available driving force decreases as speed increases.',
          'නියත වේගයෙන් ඔසවන විට ප්‍රයෝජනවත් ජවය බර හා සිරස් වේගයේ ගුණිතයයි. ප්‍රදාන ජවයෙන් ප්‍රයෝජනවත් ප්‍රතිදානය බෙදා කාර්යක්ෂමතාව ගන්න.',
        ],
        'P = mgv • η = Pₒᵤₜ/Pᵢₙ × 100% • F = P/v',
      ],
      [
        126,
        ['Curved tracks and strings', 'වක්‍ර පථ හා තන්තු'],
        [
          'Find the speed from the vertical drop before resolving forces towards the centre. At the bottom of a vertical arc the upward tension must support weight and provide centripetal force.',
          'සිරස් පහළ වැටීමෙන් වේගය සොයා ඉන්පසු කේන්ද්‍රය දෙසට බල විභේදනය කරන්න. පහළම ලක්ෂ්‍යයේ ආතතිය බරට වඩා කේන්ද්‍රාභිසාරී බලය තරම් වැඩිය.',
        ],
        'v² = u² + 2gΔh • T − mg = mv²/r',
      ],
      [
        131,
        ['Ballistic pendulum', 'ප්‍රක්ෂේපකය හා අවලම්බය'],
        [
          'Separate the short impact from the swing. Momentum determines the common speed when the projectile embeds. Mechanical energy then determines how high the pair rises.',
          'උණ්ඩය වස්තුවේ රැඳෙන ගැටුම හා පසුව ඉහළ යාම වෙන්ව සලකන්න. ගම්‍යතා සංස්ථිතියෙන් පොදු වේගයත් යාන්ත්‍රික ශක්ති සංස්ථිතියෙන් නැඟෙන උසත් ගන්න.',
        ],
        'mu = (M + m)V • ½(M + m)V² = (M + m)gh',
      ],
      [
        135,
        ['Elastic and inelastic impacts', 'ප්‍රත්‍යාස්ථ හා අප්‍රත්‍යාස්ථ ගැටුම්'],
        [
          'In an elastic one-dimensional collision the separation speed equals the approach speed. Equal masses exchange velocities. Sticking together gives maximum kinetic energy loss for fixed total momentum. The coefficient of restitution e is 1 for an elastic collision and 0 if the bodies stick.',
          'ඒකමාන පූර්ණ ප්‍රත්‍යාස්ථ ගැටුමක ළංවන සාපේක්ෂ වේගය වෙන්වන වේගයට සමානය. සමාන ස්කන්ධ ප්‍රවේග හුවමාරු කරයි. එක්ව ගමන් කරන විට චාලක ශක්ති හානිය උපරිමය. පූර්ණ ප්‍රත්‍යාස්ථ ගැටුමක ප්‍රත්‍යාගති සංගුණකය 1 යි. වස්තු එකට ඇලෙන විට එය 0 යි.',
        ],
        'e = (v₂ − v₁)/(u₁ − u₂)',
      ],
      [
        140,
        ['Engines, slopes and jets', 'එන්ජින්, බෑවුම් හා ජල පහර'],
        [
          'At steady speed uphill the engine balances resistance and the downhill component of weight. For a jet delivering fluid from rest, kinetic energy per second grows with the cube of speed for fixed nozzle area.',
          'බෑවුමක ඉහළට නියත වේගයෙන් යන විට එන්ජිමේ බලය ප්‍රතිරෝධය හා බරෙහි පහළ සංරචකය සමබර කරයි. නියත විවරයකින් පිටවන ජලයේ චාලක ජවය වේගයේ ඝනයට සමානුපාතිකය.',
        ],
        'P = (R + mg sin θ)v • Pⱼ = ½ṁv² = ½ρAv³',
      ],
    ],
  },
  {
    id: 'mechanics-3',
    grade: 12,
    title: ['Mechanics 3 · Rotation and fluids', 'යාන්ත්‍ර විද්‍යාව 3 · භ්‍රමණය හා තරල'],
    notes: [
      [
        4,
        ['Angular motion', 'කෝණික චලිතය'],
        [
          'An angle in radians is arc length divided by radius. In one period the radius sweeps through 2π radians. All points on a rigid disc share angular speed, while linear speed increases with radius.',
          'රේඩියනවලින් කෝණය චාප දිග අරයෙන් බෙදූ අගයයි. එක් ආවර්තයකදී රේඩියන 2π ක් ගෙවයි. දෘඪ තැටියක කෝණික වේගය එකම වුවද අරය වැඩි වන විට රේඛීය වේගය වැඩි වේ.',
        ],
        'θ = s/r • ω = 2πf = 2π/T • v = rω • α = Δω/Δt',
      ],
      [
        8,
        ['Centripetal acceleration', 'කේන්ද්‍රාභිසාරී ත්වරණය'],
        [
          'Velocity is tangential. Its direction changes even at constant speed. The inward resultant force bends the path. If the string breaks the body initially moves along the tangent.',
          'ප්‍රවේගය ස්පර්ශක දිශාවටය. වේගය නියත වුවත් දිශාව වෙනස් වේ. ඇතුළට ඇති සම්ප්‍රයුක්ත බලයෙන් පථය වක්‍ර වේ. තන්තුව කැඩුණ වහාම වස්තුව ස්පර්ශකය දිගේ යයි.',
        ],
        'aᵣ = v²/r = rω² • ΣFᵣ = mv²/r',
      ],
      [
        11,
        ['Vertical circle and conical pendulum', 'සිරස් වෘත්තය හා කේතුක අවලම්බය'],
        [
          'For a vertical loop, weight helps tension at the top and opposes it at the bottom. For a conical pendulum the vertical component balances weight and the horizontal component supplies the inward force.',
          'සිරස් වෘත්තයේ ඉහළදී බර හා ආතතිය එකම දිශාවටත් පහළදී ප්‍රතිවිරුද්ධ දිශාවලටත් ක්‍රියා කරයි. කේතුක අවලම්බයේ සිරස් සංරචකය බර තුලනය කරයි.',
        ],
        'Tₜ + mg = mvₜ²/r • Tᵦ − mg = mvᵦ²/r • tan θ = v²/(rg)',
      ],
      [
        14,
        ['Road bends and banked tracks', 'මාර්ග වංගු හා ආනත මාර්ග'],
        [
          'On a flat bend static friction supplies the inward force. On a correctly banked frictionless bend the normal reaction supplies its horizontal component. At a convex crest the reaction is less than the weight.',
          'තිරස් වංගුවක ස්ථිතික ඝර්ෂණය කේන්ද්‍රාභිසාරී බලය සපයයි. ආනත වංගුවක අභිලම්බ ප්‍රතික්‍රියාවේ තිරස් සංරචකය ඒ සඳහා යෙදේ. කඳු මුදුනක ප්‍රතික්‍රියාව බරට වඩා අඩුය.',
        ],
        'vₘₐₓ = √(μrg) • tan θ = v²/(rg) • R = mg − mv²/r',
      ],
      [
        16,
        ['Tension in a horizontal circle', 'තිරස් වෘත්තයක චලිතයට අවශ්‍ය ආතතිය'],
        [
          'A 0.50 kg mass moves at 5 m/s in a circle of radius 0.20 m on a smooth table. The string supplies the radial force. A breaking tension of 200 N sets the maximum safe speed. If the string passes through a hole and a mass M hangs at rest below, its weight sets the tension.',
          'සුමට මේසයක් මත 0.50 kg ස්කන්ධයක් 0.20 m අරය ඇති වෘත්තයක 5 m/s වේගයෙන් ගමන් කරයි. කේන්ද්‍රය දෙසට අවශ්‍ය බලය තන්තුවේ ආතතියෙන් ලැබේ. තන්තුව කැඩෙන ආතතිය 200 N නම් උපරිම වේගය සෙවිය හැකිය. සිදුරක් තුළින් යැවූ තන්තුවේ අනෙක් කෙළවරට M ස්කන්ධයක් එල්ලා එය නිශ්චලව පවතී නම් ආතතිය එහි බරට සමානය.',
        ],
        'T = mv²/r = 0.50 × 5²/0.20 = 62.5 N • vₘₐₓ = √(200 × 0.20/0.50) = 4√5 m/s • Mg = mv²/r ⇒ v = √(Mgr/m)',
      ],
      [
        18,
        ['Just completing a loop', 'වෘත්තයක් යන්තම් සම්පූර්ණ කිරීම'],
        [
          'At the highest point of a just-taut string the tension is zero. Use the drop of two radii to find the speed needed at the bottom, assuming no losses.',
          'තන්තුව යන්තම් ඇදී ඇති විට ඉහළම ලක්ෂ්‍යයේ ආතතිය ශූන්‍යය. ශක්ති හානි නැති විට අරය මෙන් දෙගුණයක උස වෙනස යොදා පහළ අවම වේගය සොයන්න.',
        ],
        'vₜ² = gr • vᵦ² = vₜ² + 4gr = 5gr • Tᵦ = 6mg',
      ],
      [
        20,
        ['Contact forces around a vertical loop', 'සිරස් වෘත්ත පථයක ස්පර්ශ බල'],
        [
          'A 2 kg body slides inside a smooth loop with radius 0.40 m. Take g = 10 m/s². At the minimum speed for contact, the reaction at the top is zero. Conservation of energy gives the release height above the bottom. At each height h find the speed first, then resolve weight towards the centre. At h = 0.60 m, the inward component of weight is 10 N.',
          'අරය 0.40 m වන සුමට සිරස් වෘත්ත පථයක ඇතුළු පැත්තේ 2 kg වස්තුවක් ලිස්සා යයි. g = 10 m/s² ලෙස ගන්න. ස්පර්ශය පවත්වාගත හැකි අවම වේගයේදී ඉහළම ලක්ෂ්‍යයේ ප්‍රතික්‍රියාව ශූන්‍යය. ශක්ති සංස්ථිතියෙන් පහළම ලක්ෂ්‍යයට සාපේක්ෂව වස්තුව නිදහස් කළ යුතු උස සොයන්න. එක් එක් h උසේදී පළමුව වේගය සොයා බර කේන්ද්‍රය දෙසට විභේදනය කරන්න. h = 0.60 m දී එම සංරචකය 10 N වේ.',
        ],
        'vᵦ² = 5gr = 20 m²/s² ⇒ H = vᵦ²/(2g) = 1.0 m • v² = 20 − 2gh • h = 0 ⇒ N − 20 = 2 × 20/0.40 ⇒ N = 120 N • h = 0.40 m ⇒ N = 2 × 12/0.40 = 60 N • h = 0.60 m ⇒ N + 20 cos 60° = 2 × 8/0.40 ⇒ N = 30 N',
      ],
      [
        25,
        ['Rotating walls', 'භ්‍රමණය වන සිලින්ඩරය'],
        [
          'In a spinning cylinder the wall supplies the radial force. Vertical friction supports the rider. At the minimum angular speed the maximum static friction just balances weight.',
          'භ්‍රමණය වන සිලින්ඩරයේ බිත්තිය අරීය බලය සපයයි. සිරස් ඝර්ෂණය පුද්ගලයා දරයි. අවම කෝණික වේගයේදී සීමාකාරී ඝර්ෂණය බරට සමානය.',
        ],
        'R = mω²r • μR ≥ mg • ωₘᵢₙ = √(g/μr)',
      ],
      [
        28,
        ['Moment of inertia', 'අවස්ථිති ඝූර්ණය'],
        [
          'The rotational inertia of a body depends on how far each mass is from the chosen axis. Moving a point mass twice as far from the axis quadruples its contribution.',
          'අවස්ථිති ඝූර්ණය තෝරාගත් අක්ෂයෙන් එක් එක් ස්කන්ධයට ඇති ලම්බ දුර මත රඳා පවතී. දුර දෙගුණ කළ විට එහි දායකත්වය සිව්ගුණ වේ.',
        ],
        'I = Σmr² • I = Mk² • kg m²',
      ],
      [
        32,
        ['Standard axes', 'සම්මත භ්‍රමණ අක්ෂ'],
        [
          'For the central symmetry axis a thin ring has twice the inertia of a uniform disc of equal mass and radius. Move the axis parallel by distance d using the parallel-axis theorem. The solid sphere rotates about a diameter and the uniform thin rod about a perpendicular axis through its centre.',
          'එකම ස්කන්ධය හා අරය ඇති වළල්ලක මධ්‍ය අක්ෂය වටා අවස්ථිති ඝූර්ණය ඒකාකාර තැටියක මෙන් දෙගුණයකි. සමාන්තර අක්ෂයක් සඳහා පහත ප්‍රමේයය යොදන්න. ඝන ගෝලය විෂ්කම්භයක් වටා ද ඒකාකාර සිහින් දණ්ඩ එහි මැදින් යන ලම්බ අක්ෂයක් වටා ද භ්‍රමණය වේ.',
        ],
        'I(ring) = MR² • I(disc) = ½MR² • I(sphere) = ⅖MR² • I(rod) = ML²/12 • I = I(cm) + Md²',
      ],
      [
        36,
        ['Torque and angular momentum', 'ව්‍යාවර්තය හා කෝණික ගම්‍යතාව'],
        [
          'Torque equals force times perpendicular distance to its line of action. About a fixed axis the net torque is the rate of change of angular momentum.',
          'ව්‍යාවර්තය යනු බලය සහ එහි ක්‍රියා රේඛාවට අක්ෂයේ සිට ඇති ලම්බ දුරෙහි ගුණිතයයි. සම්ප්‍රයුක්ත ව්‍යාවර්තය කෝණික ගම්‍යතාව වෙනස් වීමේ ශීඝ්‍රතාවයි.',
        ],
        'τ = Fr sin θ • L = Iω • Στ = dL/dt = Iα (I constant)',
      ],
      [
        40,
        ['Uniform angular acceleration', 'ඒකාකාර කෝණික ත්වරණය'],
        [
          'Use the rotational motion equations for constant torque and fixed inertia. Convert revolutions per minute to radians per second before finding the stopping angle.',
          'ව්‍යාවර්තය හා අවස්ථිති ඝූර්ණය නියත විට භ්‍රමණ සමීකරණ යොදන්න. මිනිත්තුවක වට ගණන තත්පරයකට රේඩියන බවට මාරු කරන්න.',
        ],
        'ω = ω₀ + αt • θ = ω₀t + ½αt² • ω² = ω₀² + 2αθ • 60 rpm = 2π rad s⁻¹',
      ],
      [
        45,
        ['Pulley with inertia', 'ස්කන්ධය සහිත කප්පිය'],
        [
          'A pulley with inertia needs a net torque, so the two tensions differ. For no slip the rim and the string have equal tangential acceleration. For a uniform 4 kg disc of radius 0.10 m with hanging masses of 1 kg and 2 kg, the heavier mass descends. The two tensions differ because their resultant torque accelerates the pulley. Take g = 10 m/s² and assume the string does not slip.',
          'ස්කන්ධය සහිත කප්පියක් ත්වරණය කිරීමට ව්‍යාවර්තයක් අවශ්‍ය බැවින් දෙපස ආතති අසමානය. ලිස්සීමක් නැති විට දාරයේ හා තන්තුවේ ස්පර්ශීය ත්වරණ සමානය. අරය 0.10 m හා ස්කන්ධය 4 kg වූ ඒකාකාර තැටියක දෙපස 1 kg හා 2 kg ස්කන්ධ එල්ලූ විට බර වැඩි ස්කන්ධය පහළ යයි. කප්පියට කෝණික ත්වරණයක් ලබා දීමට සම්ප්‍රයුක්ත බල ඝූර්ණයක් අවශ්‍ය නිසා ආතති දෙක වෙනස් වේ. g = 10 m/s² ලෙස ගෙන තන්තුව නොලිස්සන බව සලකන්න.',
        ],
        '(T₂ − T₁)r = Iα • a = rα • a = (m₂ − m₁)g/(m₁ + m₂ + I/r²) • I = ½Mr² = 0.020 kg m² • T₁ − 10 = a • 20 − T₂ = 2a • T₂ − T₁ = Ia/r² = 2a • a = 10/5 = 2 m/s² ⇒ α = 20 rad/s² • T₁ = 12 N, T₂ = 16 N',
      ],
      [
        50,
        ['Conservation during rotation', 'භ්‍රමණයේදී සංස්ථිතිය'],
        [
          'Without external torque, angular momentum stays fixed. A person moving towards the centre of a rotating platform reduces the total inertia and increases angular speed.',
          'බාහිර ව්‍යාවර්තය ශූන්‍ය විට කෝණික ගම්‍යතාව නියතය. භ්‍රමණය වන වේදිකාවේ මැදට ගිය විට මුළු අවස්ථිති ඝූර්ණය අඩු වී කෝණික වේගය වැඩි වේ.',
        ],
        'I₁ω₁ = I₂ω₂ • K = ½Iω² = L²/(2I)',
      ],
      [
        54,
        ['Rolling without slipping', 'ලිස්සීමෙන් තොර පෙරළීම'],
        [
          'The point touching a stationary road is instantaneously at rest. The top moves at twice the centre speed. Add translational and rotational kinetic energies.',
          'නිශ්චල මාර්ගයට ස්පර්ශ වන ලක්ෂ්‍යය එම මොහොතේ නිශ්චලය. මුදුනේ වේගය කේන්ද්‍රයේ වේගය මෙන් දෙගුණයකි. උත්තාරණ හා භ්‍රමණ චාලක ශක්ති එකතු කරන්න.',
        ],
        'v = rω • K = ½Mv² + ½Iω²',
      ],
      [
        58,
        ['Rolling down a slope', 'බෑවුමක පෙරළීම'],
        [
          'For lossless rolling from rest, the same vertical drop produces a greater speed when less mass lies near the rim. A solid sphere beats a hoop on the same incline.',
          'ශක්ති හානි නැතිව එකම උසකින් පෙරළෙන විට ස්කන්ධය අක්ෂයට සමීප වස්තුවේ වේගය වැඩිය. එබැවින් ඝන ගෝලය වළල්ලට පෙර පහළට ළඟා වේ.',
        ],
        'Mgh = ½(M + I/r²)v² • a = g sin θ/(1 + I/Mr²)',
      ],
      [
        62,
        ['Hydrostatic pressure', 'නිශ්චල තරල පීඩනය'],
        [
          'Pressure acts normally to a surface. At equal depth in a connected stationary liquid it is the same regardless of vessel shape. A pressure–depth graph has gradient ρg.',
          'පීඩනය නිසා ඇති බලය පෘෂ්ඨයට ලම්බය. සම්බන්ධිත නිශ්චල ද්‍රවයක එකම ගැඹුරේ පීඩනය බඳුනේ හැඩයෙන් ස්වායත්තය. පීඩන ගැඹුරු ප්‍රස්තාරයේ අනුක්‍රමණය ρg ය.',
        ],
        'P = F/A • P = P₀ + ρgh • ΔP = Σρᵢghᵢ',
      ],
      [
        66,
        ['Upthrust and Archimedes’ principle', 'උඩුකුරු තෙරපුම හා ආකිමිඩීස් මූලධර්මය'],
        [
          'The bottom face experiences greater pressure than the top. The resultant upward force equals the weight of displaced fluid. Use only the immersed volume.',
          'පහළ මුහුණතේ පීඩනය ඉහළට වඩා වැඩිය. සම්ප්‍රයුක්ත උඩුකුරු තෙරපුම විස්ථාපිත තරලයේ බරට සමානය. ගිලුණු පරිමාව පමණක් යොදන්න.',
        ],
        'U = ρgV • Wₐₚₚ = W − U',
      ],
      [
        69,
        ['Weighing in a liquid', 'ද්‍රවයක කිරීම'],
        [
          'For a fully immersed solid suspended without touching the container, loss of weight equals upthrust. Compare readings in air and water to calculate relative density.',
          'බඳුනේ නොගැටෙන ලෙස මුළුමනින්ම ගිල්වූ ඝනයක බර අඩුවීම උඩුකුරු තෙරපුමට සමානය. වාතයේ හා ජලයේ බර සසඳා සාපේක්ෂ ඝනත්වය ගන්න.',
        ],
        'ρₛ/ρw = Wₐ/(Wₐ − Ww)',
      ],
      [
        73,
        ['Floating equilibrium and stability', 'පාවීමේ සමතුලිතතාව හා ස්ථායිතාව'],
        [
          'A floating object displaces its weight of liquid. When tilted, the centre of buoyancy shifts. A restoring couple brings a stable object upright.',
          'පාවෙන වස්තුවක් තම බරට සමාන බරක් ඇති ද්‍රවයක් විස්ථාපනය කරයි. ඇල වූ විට උත්ප්ලාවකතා කේන්ද්‍රය මාරු වේ. ස්ථායි වස්තුවකට යථාස්ථාපන බල යුග්මයක් ලැබේ.',
        ],
        'Vᵢ/V = ρₛ/ρₗ • U = mg',
      ],
      [
        77,
        ['Pascal’s principle and hydraulics', 'පැස්කල් මූලධර්මය හා ද්‍රව පීඩකය'],
        [
          'An extra pressure applied to a confined liquid is transmitted throughout. A large piston multiplies force and travels a proportionally shorter distance.',
          'සංවෘත ද්‍රවයට යෙදූ අමතර පීඩනය සෑම තැනටම සම්ප්‍රේෂණය වේ. විශාල පිස්ටනයෙන් වැඩි බලයක් ලබාදෙන අතර එය ගමන් කරන දුර අඩු වේ.',
        ],
        'F₁/A₁ = F₂/A₂ • A₁x₁ = A₂x₂',
      ],
      [
        80,
        ['Streamlines and continuity', 'ධාරා රේඛා හා සන්තති සමීකරණය'],
        [
          'A streamline is tangent to local velocity. In steady incompressible flow the volume crossing each section per second is constant. Halving the radius quadruples the speed.',
          'ධාරා රේඛාවකට ස්පර්ශකය එතැන ප්‍රවේග දිශාවයි. අසම්පීඩ්‍ය ස්ථාවර ප්‍රවාහයක ඒකක කාලයකදී ගලන පරිමාව නියතය. අරය අඩක් කළ විට වේගය සිව්ගුණ වේ.',
        ],
        'Q = Av • A₁v₁ = A₂v₂',
      ],
      [
        83,
        ['Bernoulli’s equation', 'බර්නූලි සමීකරණය'],
        [
          'Along a streamline in steady inviscid incompressible flow the sum of pressure, kinetic energy per volume and gravitational energy per volume is constant. At equal heights a narrowing lowers static pressure.',
          'දුස්ස්‍රාවිතාව නොසලකා හැරිය හැකි ස්ථාවර අසම්පීඩ්‍ය ප්‍රවාහයක ධාරා රේඛාවක් ඔස්සේ පීඩනය හා ඒකක පරිමාවක චාලක සහ විභව ශක්තිවල එකතුව නියතය. එකම උසේ පටු කොටසේ පීඩනය අඩුය.',
        ],
        'P + ½ρv² + ρgh = constant • P₁ − P₂ = ½ρ(v₂² − v₁²)',
      ],
      [
        86,
        ['Efflux and range', 'පිටවන ද්‍රවයේ වේගය හා පරාසය'],
        [
          'A small opening at depth h below a large free surface gives an ideal horizontal jet. If the opening is y above the floor, combine the fall time with the exit speed.',
          'විශාල ටැංකියක මතුපිටට h ගැඹුරේ කුඩා සිදුරකින් තිරස් ජල පහරක් පිට වේ. සිදුර බිමට ඉහළින් y උසක නම් වැටෙන කාලය හා පිටවන වේගය යොදා පරාසය සොයන්න.',
        ],
        'v = √(2gh) • t = √(2y/g) • x = 2√(hy)',
      ],
      [
        89,
        ['Immersion and balance readings', 'ගිල්වීම හා තරාදි පාඨාංක'],
        [
          'As an externally suspended solid enters water its supporting tension falls. The container experiences an equal downward reaction. After total immersion these readings stay constant if density stays fixed.',
          'බාහිරව එල්ලූ ඝනයක් ජලයේ ගිලෙන විට තන්තුවේ ආතතිය අඩු වේ. බඳුන මත එයට සමාන පහළ ප්‍රතික්‍රියාවක් ඇති වේ. සම්පූර්ණයෙන් ගිලුණු පසු පාඨාංක නියත වේ.',
        ],
        'T = mg − ρgVᵢ • ΔR = ρgVᵢ',
      ],
      [
        90,
        ['Moving a metal block into a floating vessel', 'ලෝහ කුට්ටියක් පාවෙන බඳුනකට මාරු කිරීම'],
        [
          'A 200 g vessel floats in water and displaces 200 cm³. A separate 200 g block of density 8000 kg/m³ rests on the bottom and displaces 25 cm³. Transfer the block into the vessel. If the vessel remains afloat it now displaces 400 cm³, an increase of 175 cm³ over the previous combined displacement.',
          'ජලයේ පාවෙන 200 g බඳුනක් 200 cm³ ජල පරිමාවක් විස්ථාපනය කරයි. පතුලේ ඇති 8000 kg/m³ ඝනත්වයෙන් යුත් 200 g ලෝහ කුට්ටියක් විස්ථාපනය කරන්නේ 25 cm³ පමණි. කුට්ටිය පාවෙන බඳුනට දමන්න. බඳුන තවදුරටත් පාවේ නම් එය දැන් 400 cm³ ජල පරිමාවක් විස්ථාපනය කරයි. මෙය කලින් දෙකම විස්ථාපනය කළ මුළු පරිමාවට වඩා 175 cm³ වැඩිය.',
        ],
        'V₁ = 0.2/1000 m³ = 200 cm³ • V₂ = 0.2/8000 m³ = 25 cm³ • V₃ = 0.4/1000 m³ = 400 cm³ • ΔV = 400 − (200 + 25) = 175 cm³',
      ],
      [
        92,
        ['Melting floating ice with a load', 'භාරයක් සහිත පාවෙන අයිස් දියවීම'],
        [
          'Floating ice displaces water equal in weight to the ice. When pure ice melts in fresh water, the meltwater fills the same volume as the water previously displaced. If a dense stone on the ice sinks after melting, the level falls. The stone now displaces only its own volume. A light floating object still displaces its own weight of water, so the level stays unchanged.',
          'පාවෙන අයිස් කැබැල්ලක් එහි බරට සමාන ජල බරක් විස්ථාපනය කරයි. මිරිදියෙහි පාවෙන පිරිසිදු අයිස් දිය වූ විට ලැබෙන ජල පරිමාව මුලින් විස්ථාපිත ජල පරිමාවට සමානය. අයිස් මත තිබූ ඝනත්වයෙන් වැඩි ගලක් අයිස් දිය වූ පසු පතුලට ගිලේ නම් ජල මට්ටම පහළ යයි. එවිට ගල විස්ථාපනය කරන්නේ එහිම පරිමාව පමණි. සැහැල්ලු වස්තුවක් දිගටම පාවේ නම් එය තවමත් තම බරට සමාන ජල බරක් විස්ථාපනය කරන නිසා ජල මට්ටම වෙනස් නොවේ.',
        ],
        'V₁ = m/ρʷ • V₂ = m/ρʷ ⇒ V₁ = V₂ • ρₛ > ρʷ ⇒ mₛ/ρₛ < mₛ/ρʷ',
      ],
      [
        97,
        ['Manometers and U-tubes', 'මැනෝමීටරය හා U නළය'],
        [
          'Choose a common horizontal level in the same continuous liquid. Add ρgh moving down a column and subtract it going up. Equal surface pressures cancel.',
          'එකම අඛණ්ඩ ද්‍රවයේ පොදු තිරස් මට්ටමක් තෝරන්න. තීරුවක පහළට යන විට ρgh එකතු කර ඉහළට යන විට අඩු කරන්න. සම මතුපිට පීඩන කැපී යයි.',
        ],
        'Pₐ + ρ₁gh₁ = Pᵦ + ρ₂gh₂ • ρ₁h₁ = ρ₂h₂ (Pₐ = Pᵦ)',
      ],
      [
        102,
        ['Pipes and siphons', 'නළ හා සයිෆනය'],
        [
          'Compare the free surface and outlet of a filled siphon. The outlet must be lower for sustained flow. Pressure is lowest near the crest in a uniform tube and must stay above vapour pressure.',
          'ද්‍රවයෙන් පිරුණු සයිෆනයක ප්‍රවාහය පවත්වා ගැනීමට පිටවන අගය නිදහස් පෘෂ්ඨයට වඩා පහළින් තිබිය යුතුය. මුදුනේ පීඩනය වාෂ්ප පීඩනයට වඩා වැඩි විය යුතුය.',
        ],
        'v ≈ √(2gΔh) • Ptop = Pₐₜₘ − ρgh − ½ρv²',
      ],
      [
        105,
        ['Lift from pressure differences', 'පීඩන වෙනසින් ඇති වන එසවුම'],
        [
          'Compare pressures above and below a wing. A lower pressure on top contributes an upward force. For a uniform difference multiply by projected area.',
          'පියාපතේ ඉහළ හා පහළ පීඩන සසඳන්න. ඉහළ පීඩනය අඩු වන විට ඉහළට බලයක් ඇති වේ. ඒකාකාර පීඩන වෙනස ප්‍රක්ෂේපිත වර්ගඵලයෙන් ගුණ කරන්න.',
        ],
        'F ≈ (Pbelow − Pabove)A',
      ],
      [
        108,
        ['Force against immersion depth', 'ගිලෙන ගැඹුර අනුව බලය'],
        [
          'The gradient of upthrust against immersion depth is proportional to the cross-sectional area at the waterline. A cylinder gives a straight segment. A sphere gives a curve steepest at its middle.',
          'ගිලෙන ගැඹුරට එරෙහි උඩුකුරු තෙරපුම් ප්‍රස්තාරයේ අනුක්‍රමණය ජල මට්ටමේ හරස්කඩට සමානුපාතිකය. සිලින්ඩරයට සරල රේඛාවක්ද ගෝලයට මැදදී වැඩිම බෑවුම ඇති වක්‍රයක්ද ලැබේ.',
        ],
        'dU/dh = ρgA(h) • T + U = mg',
      ],
    ],
  },
  {
    id: 'waves',
    grade: 12,
    title: ['Simple harmonic oscillations and waves', 'සරල අනුවර්තී දෝලන හා තරංග'],
    notes: [
      [
        3,
        ['Periodic motion', 'ආවර්ත චලිතය'],
        [
          'Measure displacement from equilibrium. Amplitude is the greatest magnitude of displacement. One oscillation ends at the same position moving in the same direction.',
          'සමතුලිත පිහිටුමේ සිට විස්ථාපනය මනින්න. එහි උපරිම විශාලත්වය විස්තාරයයි. එකම පිහිටුමට එකම දිශාවට චලනය වෙමින් නැවත පැමිණි විට දෝලනයක් සම්පූර්ණ වේ.',
        ],
        'T = t/N • f = 1/T • ω = 2πf',
      ],
      [
        6,
        ['Projection of circular motion', 'වෘත්ත චලිතයේ ප්‍රක්ෂේපණය'],
        [
          'Project uniform circular motion onto a diameter. The acceleration points towards the centre and is proportional to displacement in magnitude. This defines simple harmonic motion (SHM).',
          'ඒකාකාර වෘත්ත චලිතය විෂ්කම්භයක් මත ප්‍රක්ෂේපණය කරන්න. ත්වරණය කේන්ද්‍රය දෙසට වන අතර එහි විශාලත්වය විස්ථාපනයේ විශාලත්වයට අනුලෝමව සමානුපාතික වේ. මෙය සරල අනුවර්තී චලිතයකි.',
        ],
        'x = A sin(ωt + φ) • a = −ω²x',
      ],
      [
        9,
        ['Springs and pendulums', 'දුනු හා අවලම්බ'],
        [
          'For a vertical spring subtract the static extension before measuring x. For a simple pendulum use the small-angle approximation in radians to obtain a linear restoring force.',
          'සිරස් දුන්නක x මැනීමට පෙර ස්ථිතික විතතිය අඩු කරන්න. සරල අවලම්බයට කුඩා කෝණ රේඩියනවලින් ගෙන රේඛීය ප්‍රතිෂ්ඨාපන බලයක් ලබා ගන්න.',
        ],
        'kΔl = mg • T = 2π√(m/k) • sin θ ≈ θ ⇒ T ≈ 2π√(L/g)',
      ],
      [
        11,
        ['Reading displacement and velocity graphs', 'විස්ථාපන හා ප්‍රවේග ප්‍රස්තාර'],
        [
          'The slope of x against time gives velocity. Velocity leads displacement by a quarter cycle. At each turning point velocity is zero and acceleration is greatest in magnitude.',
          'විස්ථාපන කාල ප්‍රස්තාරයේ අනුක්‍රමණය ප්‍රවේගයයි. ප්‍රවේගය විස්ථාපනයට වඩා වටයකින් හතරෙන් එකක් ඉදිරියෙන් පවතී. හැරවුම් ලක්ෂ්‍යයේ ප්‍රවේගය ශූන්‍ය වන අතර ත්වරණයේ විශාලත්වය උපරිම වේ.',
        ],
        'v = Aω cos(ωt + φ) • v² = ω²(A² − x²)',
      ],
      [
        14,
        ['Energy in an oscillation', 'දෝලනයක ශක්තිය'],
        [
          'Kinetic energy is greatest at the centre. Elastic potential energy relative to equilibrium increases with the square of displacement. Each energy repeats twice in a cycle.',
          'මධ්‍යයේදී චාලක ශක්තිය උපරිම වේ. සමතුලිතතාවට සාපේක්ෂ ප්‍රත්‍යාස්ථ විභව ශක්තිය විස්ථාපනයේ වර්ගය අනුව වැඩි වේ. එක් වටයකදී එක් එක් ශක්තිය දෙවරක් පුනරාවර්තනය වේ.',
        ],
        'E = ½kA² • U = ½kx² • K = ½k(A² − x²) • K = U ⇒ x = ±A/√2',
      ],
      [
        18,
        ['Damping, forced oscillation and resonance', 'අවමන්දනය, කෘත දෝලන හා අනුනාදය'],
        [
          'Damping dissipates energy. Critical damping gives the fastest return without overshoot. A periodic driving force gives a large response near the natural frequency. Stronger damping broadens and lowers the peak.',
          'අවමන්දනයෙන් ශක්තිය හානි වේ. ක්‍රාන්තික අවමන්දනයේදී සමතුලිත පිහිටුම පසු නොකර ඉක්මනින්ම එයට ළඟා වේ. ස්වාභාවික සංඛ්‍යාතය අසල කෘත දෝලනවල විස්තාරය විශාල වේ. අවමන්දනය වැඩි කළ විට අනුනාද මුදුන පහත් වී පළල් වේ.',
        ],
        'f₀ = [1/(2π)]√(k/m)',
      ],
      [
        21,
        ['Finding the period from acceleration', 'ත්වරණයෙන් ආවර්ත කාලය සෙවීම'],
        [
          'The negative slope of an acceleration–displacement graph gives ω squared in magnitude. Use consistent units on both axes before taking the square root.',
          'ත්වරණ විස්ථාපන ප්‍රස්තාරයේ ඍණ අනුක්‍රමණයේ විශාලත්වය ω වර්ගයයි. වර්ගමූලය ගැනීමට පෙර අක්ෂ දෙකේ ඒකක ගැළපිය යුතුය.',
        ],
        'a = −6400π²x ⇒ ω = 80π rad s⁻¹ ⇒ f = 40 Hz',
      ],
      [
        24,
        ['Time to reach a displacement', 'විස්ථාපනයකට ළඟා වීමට ගතවන කාලය'],
        [
          'Choose the sine form for a particle starting at the centre in the positive direction. A particle on a vibrating platform loses contact when the normal reaction first falls to zero.',
          'ධන දිශාවට මධ්‍යයෙන් ඇරඹෙන අංශුවකට සයින් ආකාරය ගන්න. දෝලනය වන වේදිකාවක් මත වස්තුවක අභිලම්බ ප්‍රතික්‍රියාව පළමුව ශූන්‍ය වූ විට ස්පර්ශය ගිලිහේ.',
        ],
        'x(T/8) = A/√2 • x(T/12) = A/2 • R = m(g + a)',
      ],
      [
        27,
        ['Equivalent spring constant', 'සමක දුනු නියතය'],
        [
          'Parallel springs share extension and their forces add. Series springs bear the same force and their extensions add. Insert the resulting stiffness into the period expression.',
          'සමාන්තර දුනුවල විතතිය සමාන වන අතර බල එකතු වේ. ශ්‍රේණිගත දුනුවල බලය සමාන වන අතර විතති එකතු වේ. ලැබෙන සමක නියතය ආවර්ත කාල සමීකරණයට යොදන්න.',
        ],
        'kₚ = k₁ + k₂ • 1/kₛ = 1/k₁ + 1/k₂ • T² = 4π²m/k',
      ],
      [
        30,
        ['Travelling waves', 'ප්‍රගාමී තරංග'],
        [
          'A wave transfers energy as neighbouring particles oscillate about equilibrium. Transverse displacement is across the direction of propagation. Longitudinal displacement is along it.',
          'අසල්වැසි අංශු සමතුලිත පිහිටුම් වටා දෝලනය වෙද්දී තරංගයකින් ශක්තිය ගෙන යයි. තීර්යක් තරංගයක විස්ථාපනය ප්‍රචාරණ දිශාවට ලම්බය. අන්වායාම තරංගයක එය ප්‍රචාරණ දිශාවට සමාන්තරය.',
        ],
        'v = λ/T = fλ',
      ],
      [
        34,
        ['Wave profile and particle motion', 'තරංග ආකෘතිය හා අංශු චලිතය'],
        [
          'A spatial snapshot shows wavelength. A time trace at one point shows period. A right-moving profile advances a quarter wavelength in a quarter period.',
          'එක් මොහොතක අවකාශීය ප්‍රස්තාරයෙන් තරංග ආයාමයත් එක් ලක්ෂ්‍යයක කාල ප්‍රස්තාරයෙන් ආවර්ත කාලයත් ලැබේ. කාලාවර්තයෙන් හතරෙන් එකකදී රටාව තරංග ආයාමයෙන් හතරෙන් එකක් ඉදිරියට යයි.',
        ],
        'y = A sin(ωt − kx) • k = 2π/λ • Δt = T/4 ⇒ Δx = λ/4',
      ],
      [
        39,
        ['Compressions, rarefactions and phase', 'සම්පීඩන, විරලන හා කලාව'],
        [
          'A compression forms where adjacent particles crowd together. Pressure is largest where the displacement gradient is most negative. Points separated by a whole wavelength oscillate in phase.',
          'යාබද අංශු රැස්වන තැන සම්පීඩනයක් සෑදේ. විස්ථාපන අනුක්‍රමණය වඩාත් ඍණ තැන පීඩනය වැඩිය. තරංග ආයාමයකින් වෙන් වූ ලක්ෂ්‍ය එකම කලාවෙන් දෝලනය වේ.',
        ],
        'Δφ = 2πΔx/λ • Δx = λ/2 ⇒ Δφ = π',
      ],
      [
        42,
        ['Wave speed and reflection', 'තරංග වේගය හා පරාවර්තනය'],
        [
          'The source fixes frequency. Speed depends on the medium. A pulse reflected at a fixed end inverts, while reflection at a free end preserves its direction of displacement.',
          'සංඛ්‍යාතය ප්‍රභවය මතත් වේගය මාධ්‍යය මතත් රඳා පවතී. ස්ථිර කෙළවරකින් පරාවර්තනය වන ස්පන්දය උඩු යටිකුරු වේ. නිදහස් කෙළවරකදී විස්ථාපන දිශාව රැකේ.',
        ],
        'v₂/v₁ = λ₂/λ₁ • Δφ = π (fixed end)',
      ],
      [
        45,
        ['Superposition of pulses', 'ස්පන්ද අධිස්ථාපනය'],
        [
          'At each point add the signed displacements. Equal opposite pulses cancel momentarily and pass through each other in a linear medium. Coherent sources maintain a constant phase difference.',
          'එක් එක් ලක්ෂ්‍යයේ සලකුණු සහිත විස්ථාපන එකතු කරන්න. රේඛීය මාධ්‍යයක සමාන ප්‍රතිවිරුද්ධ ස්පන්ද මොහොතකට අවලංගු වී එකිනෙක පසු කරයි. සංගත ප්‍රභව අතර කලා වෙනස නියතය.',
        ],
        'y = y₁ + y₂ • Aᵣ² = A₁² + A₂² + 2A₁A₂ cos Δφ',
      ],
      [
        48,
        ['Diffraction at a gap', 'විවරයක විවර්තනය'],
        [
          'Spreading is pronounced when the opening is comparable to or smaller than the wavelength. Calculate the wavelength using the wave speed in the medium concerned.',
          'විවරය තරංග ආයාමයට සමාන හෝ ඊට කුඩා වූ විට පැතිරීම වැඩිය. අදාළ මාධ්‍යයේ වේගයෙන් තරංග ආයාමය සොයන්න.',
        ],
        '340 m s⁻¹ / 340 Hz = 1 m • 1500 m s⁻¹ / 340 Hz ≈ 4.41 m',
      ],
      [
        51,
        ['Path difference and interference', 'පථ අන්තරය හා නිරෝධනය'],
        [
          'For two in-phase sources subtract the distances to the observation point. Whole wavelengths give reinforcement. An odd number of half wavelengths gives a minimum.',
          'එකම කලාවෙන් ක්‍රියා කරන ප්‍රභව දෙකේ සිට නිරීක්ෂණ ලක්ෂ්‍යයට දුරවල වෙනස ගන්න. පූර්ණ තරංග ආයාමවලදී ශක්තිමත් වීමත් අර්ධ තරංග ආයාම ඔත්තේ ගණනකදී අවමයක් ද ලැබේ.',
        ],
        'Δr = nλ • Δr = (n + ½)λ',
      ],
      [
        55,
        ['Constructing the resultant pulse', 'සම්ප්‍රයුක්ත ස්පන්දය ඇඳීම'],
        [
          'Move each pulse by the distance it travels in the interval. Reflect any part that reaches the boundary, apply the appropriate sign, then add heights point by point.',
          'කාල පරාසයේදී එක් එක් ස්පන්දය යන දුරට එය ගෙන යන්න. සීමාවට ළඟා වන කොටස පරාවර්තනය කර නිවැරදි ලකුණ යොදා ලක්ෂ්‍යයෙන් ලක්ෂ්‍යයට උස එකතු කරන්න.',
        ],
        'Δx = vΔt • (+3 cm) + (−2 cm) = +1 cm',
      ],
      [
        58,
        ['Wavefronts at boundaries', 'සීමාවක තරංග පෙරමුණු'],
        [
          'Rays are perpendicular to wavefronts in an isotropic medium. A speed change alters the spacing and generally the direction of the wavefronts. Measure angles from the normal.',
          'සමදිශ මාධ්‍යයක කිරණ තරංග පෙරමුණුවලට ලම්බය. වේගය වෙනස් වූ විට පෙරමුණු අතර පරතරයත් සාමාන්‍යයෙන් දිශාවත් වෙනස් වේ. කෝණ අභිලම්බයෙන් මනින්න.',
        ],
        'sin i / sin r = v₁/v₂',
      ],
      [
        62,
        ['Beats', 'ස්වර සංගතය හා නුගැසුම්'],
        [
          'Two close frequencies produce alternating reinforcement and cancellation. Count loudness maxima per second. One beat interval is the time between successive maxima.',
          'ආසන්න සංඛ්‍යාත දෙකකින් මාරුවෙන් මාරුවට ශක්තිමත් වීම හා දුර්වල වීම ඇති වේ. තත්පරයකට ඇසෙන ශබ්ද ප්‍රබලතා උපරිම ගණන් කරන්න. යාබද උපරිම දෙකක් අතර කාලය එක් නුගැසුම් කාලයකි.',
        ],
        'fᵦ = abs(f₁ − f₂) • 256 Hz, 260 Hz ⇒ 4 Hz • Tᵦ = 0.25 s',
      ],
      [
        65,
        ['Finding an unknown frequency', 'නොදන්නා සංඛ්‍යාතය සෙවීම'],
        [
          'Beat frequency gives two candidates. Adding wax to a tuning fork lowers its frequency. If the beat rate initially falls after a small loading, that fork originally had the higher frequency.',
          'නුගැසුම් සංඛ්‍යාතයෙන් අගයන් දෙකක් ලැබේ. සරසුලකට ඉටි එක් කළ විට සංඛ්‍යාතය අඩු වේ. සුළු ඉටි ප්‍රමාණයක් එක් කළ විට නුගැසුම් අඩු වුවහොත් එම සරසුලේ මුල් සංඛ්‍යාතය වැඩිය.',
        ],
        'f = 256 ± 3 Hz ⇒ 253 Hz / 259 Hz',
      ],
      [
        69,
        ['Standing waves, nodes and antinodes', 'ස්ථාවර තරංග, නිස්පන්ද හා ප්‍රස්පන්ද'],
        [
          'Equal waves moving in opposite directions form a stationary pattern with zero net energy flow. Particles between consecutive nodes oscillate in phase. Adjacent loops are in opposite phase.',
          'ප්‍රතිවිරුද්ධ දිශාවල යන සමාන තරංගවලින් ශුද්ධ ශක්ති ගලා යාමක් නැති ස්ථාවර රටාවක් සෑදේ. යාබද නිස්පන්ද අතර අංශු එකම කලාවෙන් ද යාබද පුඩු ප්‍රතිවිරුද්ධ කලාවෙන් ද දෝලනය වේ.',
        ],
        'y = 2A sin(kx) cos(ωt) • NN = λ/2 • NA = λ/4',
      ],
      [
        74,
        ['Speed of sound', 'ධ්වනි වේගය'],
        [
          'Wave speed increases with stiffness and decreases with density at fixed stiffness. For an ideal gas use the adiabatic bulk modulus. At fixed composition the speed varies as the square root of absolute temperature.',
          'දෘඪතාව වැඩි වන විට වේගය වැඩි වේ. එකම දෘඪතාවේදී ඝනත්වය වැඩි වන විට වේගය අඩු වේ. පරිපූර්ණ වායුවකට රුද්ධතාපී පරිමා මාපාංකය ගන්න. සංයුතිය නියත විට වේගය නිරපේක්ෂ උෂ්ණත්වයේ වර්ගමූලයට සමානුපාතිකය.',
        ],
        'v = √(B/ρ) • v = √(γp/ρ) = √(γRT/M)',
      ],
      [
        78,
        ['Harmonics of strings and rods', 'තත් හා දඬුවල උපරිතාන'],
        [
          'A fixed end is a displacement node and a free end an antinode. A rod clamped at its centre has a node there and free ends. For longitudinal vibration in a thin rod use Young’s modulus.',
          'ස්ථිර කෙළවර විස්ථාපන නිස්පන්දයකි. නිදහස් කෙළවර ප්‍රස්පන්දයකි. මධ්‍යයෙන් අල්ලා ඇති දණ්ඩක මධ්‍යයේ නිස්පන්දයක් හා දෙකෙළවර ප්‍රස්පන්ද ඇත. සිහින් දණ්ඩේ අන්වායාම කම්පන සඳහා යං මාපාංකය ගන්න.',
        ],
        'v = √(Y/ρ) • f₀ = v/(2L) • f₀, 3f₀, 5f₀, …',
      ],
      [
        82,
        ['Open and stopped pipes', 'විවෘත හා සංවෘත නළ'],
        [
          'An open end has a pressure node near it. A closed end has a displacement node. Add one end correction e per open end. A pipe closed at one end admits odd harmonics.',
          'විවෘත කෙළවර ආසන්නයේ පීඩන නිස්පන්දයකි. වසා ඇති කෙළවරේ විස්ථාපන නිස්පන්දයකි. විවෘත කෙළවරකට e බැගින් අන්ත ශෝධනය එක් කරන්න. එක් කෙළවරක් වැසූ නළයක ඔත්තේ උපරිතාන ලැබේ.',
        ],
        'f(open) = nv/[2(L + 2e)] • f(stopped) = (2n − 1)v/[4(L + e)] • n = 1, 2, …',
      ],
      [
        86,
        ['Resonance tube and sonometer', 'අනුනාද නළය හා ඒකතන්ත්‍රිය'],
        [
          'Successive resonant lengths for the same fork differ by half a wavelength. On a sonometer adjust the bridge until the string resonates and a light paper rider falls.',
          'එකම සරසුලකට යාබද අනුනාද දිගවල වෙනස තරංග ආයාමයෙන් අඩකි. ඒකතන්ත්‍රියේ තන්තුව අනුනාද වී කුඩා කඩදාසි කැබැල්ල වැටෙන තෙක් ආධාරකය සකසන්න.',
        ],
        'v = 2f(L₂ − L₁) • e = λ/4 − L₁ • f₁ = √(F/μ)/(2L)',
      ],
      [
        91,
        ['Tension and mass per unit length', 'ආතතිය හා ඒකක දිගක ස්කන්ධය'],
        [
          'Compute linear density from the cross section of a uniform wire. A string with both ends fixed contains a whole number of half wavelengths. Count loops to identify the harmonic.',
          'ඒකාකාර කම්බියක හරස්කඩින් රේඛීය ඝනත්වය සොයන්න. දෙකෙළවර සවි කළ තන්තුවක අර්ධ තරංග ආයාම පූර්ණ ගණනක් ඇත. පුඩු ගණනින් උපරිතානය හඳුනා ගන්න.',
        ],
        'μ = m/L = ρπr² • v = √(F/μ) • fₙ = nv/(2L)',
      ],
      [
        95,
        ['Tuning by changing length', 'දිග වෙනස් කර සුසර කිරීම'],
        [
          'At fixed tension and linear density the fundamental is inversely proportional to length. If lengths of 120 and 122 cm produce two beats per second on opposite sides of the target, solve for its frequency.',
          'ආතතිය හා රේඛීය ඝනත්වය නියත විට මූලික සංඛ්‍යාතය දිගට ප්‍රතිලෝමව සමානුපාතිකය. සෙ.මී. 120 සහ 122 දිගවලදී අවශ්‍ය සංඛ්‍යාතයේ දෙපස තත්පරයට නුගැසුම් දෙක බැගින් ලැබේ නම් එම සංඛ්‍යාතය සොයන්න.',
        ],
        '(f + 2)/(f − 2) = 122/120 ⇒ f = 242 Hz',
      ],
      [
        99,
        ['Comparing resonances', 'අනුනාද සැසඳීම'],
        [
          'For a given wire and length, compare the square roots of tensions. For a stretched wire and a pipe driven together equate the frequencies of the actual modes present.',
          'එකම කම්බිය හා දිග සඳහා ආතතිවල වර්ගමූල සසඳන්න. එකට කම්පනය කරන ඇදි කම්බියක් හා නළයක් සඳහා අදාළ කම්පන ආකාරවල සංඛ්‍යාත සමාන කරන්න.',
        ],
        '√(169/144) = 13/12 • (f + 5)/(f − 5) = 13/12 ⇒ f = 125 Hz',
      ],
      [
        103,
        ['Changing air column length', 'වායු කඳේ දිග වෙනස් කිරීම'],
        [
          'Mark nodes and antinodes before selecting a wavelength. Rising water shortens the air column. For fixed sound speed each resonance of a given mode shifts to a higher frequency.',
          'තරංග ආයාමය තේරීමට පෙර නිස්පන්ද හා ප්‍රස්පන්ද ලකුණු කරන්න. ජල මට්ටම ඉහළ යාමේදී වායු කඳ කෙටි වේ. ධ්වනි වේගය නියත විට එකම කම්පන ආකාරයේ අනුනාද සංඛ්‍යාතය වැඩි වේ.',
        ],
        'L₁ + e = λ/4 • L₂ + e = 3λ/4',
      ],
      [
        107,
        ['Doppler effect', 'ඩොප්ලර් ආචරණය'],
        [
          'A moving source compresses wavefronts ahead and spreads them behind. A moving observer changes the rate at which fronts arrive. Use velocities relative to the air.',
          'චලනය වන ප්‍රභවයක් ඉදිරියේ තරංග පෙරමුණු ළං වන අතර පිටුපසදී ඈත් වේ. නිරීක්ෂකයාගේ චලිතයෙන් පෙරමුණු හමුවන ශීඝ්‍රතාව වෙනස් වේ. වාතයට සාපේක්ෂ ප්‍රවේග ගන්න.',
        ],
        'λ(front) = (v − uₛ)/f • λ(back) = (v + uₛ)/f',
      ],
      [
        111,
        ['Approach and recession', 'ළංවීම හා ඈත්වීම'],
        [
          'Take observer speed positive towards the source and source speed positive towards the observer. Compare a 400 Hz source moving at 10 m/s with a stationary listener before and after it passes.',
          'ප්‍රභවය දෙසට නිරීක්ෂක වේගයත් නිරීක්ෂකයා දෙසට ප්‍රභව වේගයත් ධන ලෙස ගන්න. 10 m/s වේගයෙන් යන 400 Hz ප්‍රභවයක් නිශ්චල නිරීක්ෂකයෙකු පසු කිරීමට පෙර හා පසු අගයන් සසඳන්න.',
        ],
        'f′ = f(v + uₒ)/(v − uₛ) • 400 × 340/330 ≈ 412.1 Hz • 400 × 340/350 ≈ 388.6 Hz',
      ],
      [
        116,
        ['Oblique motion and echoes', 'ආනත චලිතය හා දෝංකාර'],
        [
          'Use only velocity components along the line joining source and observer. For an echo from a moving reflector, find the frequency received by the reflector first, then treat it as a moving source.',
          'ප්‍රභවය හා නිරීක්ෂකයා යා කරන රේඛාව ඔස්සේ ප්‍රවේග සංරචක ගන්න. චලනය වන පරාවර්තකයකට ලැබෙන සංඛ්‍යාතය පළමුව සොයා පසුව එය චලනය වන ප්‍රභවයක් ලෙස ගන්න.',
        ],
        'uᵣ = u cos θ • f(echo) = f(v + u)/(v − u)  (approach)',
      ],
      [
        120,
        ['Doppler shift and beats', 'ඩොප්ලර් විස්ථාපනය හා නුගැසුම්'],
        [
          'When direct and reflected sounds reach the same listener, find each observed frequency separately. Their absolute difference gives the number of beats per second.',
          'සෘජු හා පරාවර්තිත ශබ්ද එකම නිරීක්ෂකයාට ලැබේ නම් එක් එක් නිරීක්ෂිත සංඛ්‍යාතය වෙනම සොයන්න. ඒවායේ වෙනසේ විශාලත්වය තත්පරයක නුගැසුම් ගණනයි.',
        ],
        'fᵦ = abs(f′₁ − f′₂)',
      ],
      [
        123,
        ['Pitch, loudness and quality', 'තානය, හඬේ සැර හා ධ්වනි ගුණය'],
        [
          'Pitch is related to frequency. Loudness depends on intensity and the sensitivity of the ear. Different mixtures of harmonics distinguish instruments playing the same note.',
          'තානය සංඛ්‍යාතය සමග සම්බන්ධය. හඬේ සැර තීව්‍රතාව හා කනේ සංවේදීතාව මත රඳා පවතී. එකම ස්වරය වයන වාද්‍ය භාණ්ඩවල හඬ උපරිතාන මිශ්‍රණ අනුව වෙන් කර හඳුනා ගත හැකිය.',
        ],
        'f₁, 2f₁, 3f₁, …',
      ],
      [
        126,
        ['Intensity level in decibels', 'ඩෙසිබල්වලින් තීව්‍රතා මට්ටම'],
        [
          'Intensity is power crossing unit area normal to propagation. For an isotropic point source without absorption it falls with the square of distance. The reference intensity corresponds to zero decibels.',
          'ප්‍රචාරණ දිශාවට ලම්බ ඒකක වර්ගඵලයක් හරහා යන ක්ෂමතාව තීව්‍රතාවයි. අවශෝෂණය නැති විට සමදිශ ලක්ෂ්‍ය ප්‍රභවයක තීව්‍රතාව දුරේ වර්ගයට ප්‍රතිලෝමව සමානුපාතිකය. යොමු තීව්‍රතාව ඩෙසිබල් ශූන්‍යයට අනුරූප වේ.',
        ],
        'I = P/(4πr²) • β = 10 log₁₀(I/I₀) dB • I₀ = 10⁻¹² W m⁻² • 1 W m⁻² ⇒ 120 dB',
      ],
      [
        129,
        ['Adding independent sound sources', 'ස්වාධීන ධ්වනි ප්‍රභව එකතු කිරීම'],
        [
          'For independent sources add intensities before converting to decibels. Doubling the number of equal sources adds roughly 3 dB. Doubling distance from a point source reduces the level by about 6 dB.',
          'ස්වාධීන ප්‍රභවවල තීව්‍රතා එකතු කර පසුව ඩෙසිබල්වලට හරවන්න. සමාන ප්‍රභව ගණන දෙගුණ කළ විට මට්ටම 3 dB පමණ වැඩි වේ. ලක්ෂ්‍ය ප්‍රභවයට දුර දෙගුණ කළ විට 6 dB පමණ අඩු වේ.',
        ],
        'Δβ = 10 log₁₀(I₂/I₁) dB',
      ],
      [
        132,
        ['Waveforms and harmonics', 'තරංග ආකාර හා උපරිතාන'],
        [
          'Construct a complex sound by adding the instantaneous displacements of its components. A change in relative harmonic amplitudes alters the shape while the fundamental period may stay fixed.',
          'සංරචකවල ක්ෂණික විස්ථාපන එකතු කර සංකීර්ණ ධ්වනියක් ගොඩනගන්න. උපරිතානවල සාපේක්ෂ විස්තාර වෙනස් වූ විට මූලික ආවර්ත කාලය නියතව තිබියදීම හැඩය වෙනස් විය හැකිය.',
        ],
        'y = A sin ωt + B sin 2ωt',
      ],
      [
        136,
        ['Light and refractive index', 'ආලෝකය හා වර්තනාංකය'],
        [
          'White light contains a range of visible wavelengths. Refractive index compares vacuum speed with speed in the material. Frequency stays constant across a stationary boundary.',
          'සුදු ආලෝකයේ දෘශ්‍ය තරංග ආයාම පරාසයක් ඇත. වර්තනාංකය රික්තයේ වේගය හා ද්‍රව්‍යයේ වේගය සසඳයි. නිශ්චල සීමාවක් හරහා සංඛ්‍යාතය වෙනස් නොවේ.',
        ],
        'c ≈ 3 × 10⁸ m s⁻¹ • n = c/v = λ₀/λ',
      ],
      [
        141,
        ['Snell’s law', 'ස්නෙල් නියමය'],
        [
          'Draw the normal at incidence. A ray entering the higher-index medium bends towards it. A graph of sin i against sin r has gradient equal to the relative index.',
          'පතන ලක්ෂ්‍යයේ අභිලම්බය අඳින්න. වැඩි වර්තනාංකයක් ඇති මාධ්‍යයට ඇතුළු වන කිරණය අභිලම්බය දෙසට නැමේ. sin i සහ sin r අතර ප්‍රස්තාරයේ අනුක්‍රමණය සාපේක්ෂ වර්තනාංකයයි.',
        ],
        'n₁ sin i = n₂ sin r • sin i / sin r = n₂/n₁',
      ],
      [
        143,
        ['Parallel slabs and reversible rays', 'සමාන්තර තහඩු හා කිරණවල ප්‍රත්‍යාවර්ත්‍යතාව'],
        [
          'Trace both interfaces of a parallel slab. In the same external medium the emergent ray is parallel to the incident ray and shifted sideways. Reverse the path to check the angles.',
          'සමාන්තර තහඩුවේ සීමා දෙකම හරහා කිරණය අඳින්න. දෙපස එකම මාධ්‍යය නම් නිර්ගත කිරණය පතන කිරණයට සමාන්තරව පාර්ශ්විකව විස්ථාපනය වේ. ප්‍රතිවිරුද්ධ මාර්ගයෙන් කෝණ පරීක්ෂා කරන්න.',
        ],
        'd = t sin(i − r)/cos r',
      ],
      [
        145,
        ['Refraction at glass and water surfaces', 'වීදුරු හා ජල පෘෂ්ඨවලදී වර්තනය'],
        [
          'Measure both angles from the normal. A ray entering glass of refractive index 1.50 from air at 60° bends towards the normal. A ray going from water of refractive index 4/3 into air at 40° bends away. For one interface the deviation is the positive difference between the two angles.',
          'කෝණ දෙකම අභිලම්බයේ සිට මනින්න. වාතයේ සිට වර්තනාංකය 1.50 වූ වීදුරුවකට 60° කින් පතනය වන කිරණය අභිලම්බය දෙසට නැමේ. වර්තනාංකය 4/3 වූ ජලයේ සිට වාතයට 40° කින් පතනය වන කිරණය අභිලම්බයෙන් ඉවතට නැමේ. එක් අතුරු මුහුණතක අපගමනය සෙවීමට විශාල කෝණයෙන් කුඩා කෝණය අඩු කරන්න.',
        ],
        'n₁ sin i = n₂ sin r • sin r = sin 60°/1.50 ⇒ r ≈ 35.26°, δ ≈ 24.74° • sin r = (4/3) sin 40° ⇒ r ≈ 58.99°, δ ≈ 18.99°',
      ],
      [
        149,
        ['Critical angle', 'අවධි කෝණය'],
        [
          'A ray travelling from high to low index emerges along the boundary at the critical angle. Above this angle total internal reflection occurs. A ray through the centre of a semicircular block meets the curved face normally.',
          'වැඩි වර්තනාංකයෙන් අඩු වර්තනාංකයට යන කිරණය අවධි කෝණයේදී සීමාව දිගේ නික්මේ. ඊට වැඩි කෝණවලදී පූර්ණ අභ්‍යන්තර පරාවර්තනය සිදු වේ. අර්ධවෘත්තාකාර කුට්ටියේ කේන්ද්‍රය හරහා යන කිරණය වක්‍ර මුහුණතට ලම්බය.',
        ],
        'sin C = n₂/n₁ • n₁ = 1.50, n₂ = 1 ⇒ C ≈ 41.8°',
      ],
      [
        154,
        ['Tracing reflected and refracted rays', 'පරාවර්තිත හා වර්තිත කිරණ ඇඳීම'],
        [
          'At each face compare the internal angle with the critical angle before using Snell’s law. At a spherical face draw the radius through the point of incidence as the normal.',
          'එක් එක් මුහුණතේ ස්නෙල් නියමය යෙදීමට පෙර අභ්‍යන්තර පතන කෝණය අවධි කෝණය සමග සසඳන්න. ගෝලීය මුහුණතක පතන ලක්ෂ්‍යය හරහා අරය අභිලම්බය ලෙස අඳින්න.',
        ],
        'i > C ⇒ i = r (reflection)',
      ],
      [
        158,
        ['Light guides and prisms', 'ආලෝක මාර්ගක හා ප්‍රිස්ම'],
        [
          'Repeated internal reflections guide light in a high-index core. A 45° ray inside glass of index 1.5 is totally reflected at a glass–air face, but changing the outside medium can prevent it.',
          'වැඩි වර්තනාංකයක් ඇති හරයක නැවත නැවත සිදුවන පූර්ණ අභ්‍යන්තර පරාවර්තන ආලෝකය ගෙන යයි. වර්තනාංකය 1.5 වූ වීදුරු තුළ 45° ක කිරණයක් වාත සීමාවේදී පූර්ණව පරාවර්තනය වේ. පිටත මාධ්‍යය වෙනස් කිරීමෙන් එය නැවැත්විය හැකිය.',
        ],
        '45° > sin⁻¹(1/1.5) • 45° < sin⁻¹(1.33/1.5)',
      ],
      [
        161,
        ['Escape cone', 'ආලෝකය නික්මෙන කේතුව'],
        [
          'For a point source under a plane water surface only rays within the critical cone escape directly. Use the depth and the critical angle to find the illuminated circle at the surface.',
          'සමතල ජල පෘෂ්ඨයක් යට ලක්ෂ්‍ය ප්‍රභවයකින් සෘජුව නික්මිය හැක්කේ අවධි කේතුව තුළ කිරණවලටය. ගැඹුර හා අවධි කෝණය භාවිතයෙන් මතුපිට වෘත්තයේ අරය සොයන්න.',
        ],
        'R = h tan C • A = πh² tan² C',
      ],
      [
        165,
        ['Apparent depth', 'දෘශ්‍ය ගැඹුර'],
        [
          'Extend the emergent rays backwards to locate the virtual image. For near-normal viewing from air divide real depth by refractive index. Add apparent thicknesses for separate layers.',
          'අතාත්වික ප්‍රතිබිම්බය සෙවීමට නිර්ගත කිරණ ආපස්සට දිගු කරන්න. වාතයෙන් අභිලම්බයට ආසන්නව බැලූ විට සත්‍ය ගැඹුර වර්තනාංකයෙන් බෙදන්න. ස්තර කිහිපයක දෘශ්‍ය ඝනකම් එකතු කරන්න.',
        ],
        'h′ ≈ h/n • h′ ≈ t₁/n₁ + t₂/n₂',
      ],
      [
        168,
        ['Apparent shift and displacement', 'දෘශ්‍ය විස්ථාපනය'],
        [
          'The apparent rise of a submerged object is the difference between its real and apparent depths. For an oblique view use the actual trigonometric angles in both media.',
          'ගිලී ඇති වස්තුවක දෘශ්‍ය ඉහළ යාම සත්‍ය හා දෘශ්‍ය ගැඹුරු අතර වෙනසයි. ආනතව බැලීමේදී මාධ්‍ය දෙකේ කෝණවල ත්‍රිකෝණමිතික අනුපාත ගන්න.',
        ],
        'Δh ≈ h(1 − 1/n) • h = 12 cm, n = 4/3 ⇒ h′ ≈ 9 cm',
      ],
      [
        172,
        ['Deviation through a prism', 'ප්‍රිස්මයක් තුළින් අපගමනය'],
        [
          'Draw normals to both refracting faces. The two internal angles sum to the prism angle. Total deviation equals the sum of deviations at the two faces.',
          'වර්තක මුහුණත් දෙකට අභිලම්බ අඳින්න. අභ්‍යන්තර වර්තන කෝණ දෙකේ එකතුව ප්‍රිස්ම කෝණයයි. මුළු අපගමනය මුහුණත් දෙකේ අපගමන එකතුවයි.',
        ],
        'A = r₁ + r₂ • δ = i + e − A',
      ],
      [
        175,
        ['Minimum deviation', 'අවම අපගමනය'],
        [
          'Plot deviation against incidence. At the minimum the light path is symmetric. Measure the minimum deviation and prism angle to find the index relative to air.',
          'පතන කෝණයට එරෙහිව අපගමනය ප්‍රස්තාරගත කරන්න. අවමයේදී ආලෝක පථය සමමිතිකය. වාතයට සාපේක්ෂ වර්තනාංකය සෙවීමට අවම අපගමනය හා ප්‍රිස්ම කෝණය මනින්න.',
        ],
        'i = e • r₁ = r₂ = A/2 • n = sin[(A + δₘ)/2]/sin(A/2)',
      ],
      [
        179,
        ['Limiting paths in prisms', 'ප්‍රිස්ම තුළ සීමාකාරී පථ'],
        [
          'For normal entry the first internal angle is zero. Test the second angle against the critical angle. In air a transmitted path through both faces requires the prism angle to be at most twice the critical angle.',
          'ලම්බව ඇතුළු වන විට පළමු වර්තන කෝණය ශූන්‍යයි. දෙවන කෝණය අවධි කෝණයට සසඳන්න. වාතයේදී මුහුණත් දෙකෙන්ම වර්තනය වීමට ප්‍රිස්ම කෝණය අවධි කෝණය මෙන් දෙගුණයට නොවැඩි විය යුතුය.',
        ],
        'r₁ = 0 ⇒ r₂ = A • A ≤ 2C',
      ],
      [
        182,
        ['Thin prism and dispersion', 'සිහින් ප්‍රිස්මය හා වර්ණ වික්ෂේපණය'],
        [
          'With small angles in radians use the thin-prism approximation. Ordinary glass bends violet light more than red light because its refractive index is greater for violet.',
          'රේඩියනවලින් මනින කුඩා කෝණ සඳහා සිහින් ප්‍රිස්ම ආසන්නය යොදන්න. සාමාන්‍ය වීදුරුවල දම් ආලෝකයට වර්තනාංකය වැඩි බැවින් රතු ආලෝකයට වඩා දම් ආලෝකය නැමේ.',
        ],
        'δ ≈ (n − 1)A • δᵥ − δᵣ ≈ (nᵥ − nᵣ)A',
      ],
      [
        187,
        ['Thin lenses and principal planes', 'සිහින් කාච හා ප්‍රධාන තල'],
        [
          'A converging lens brings paraxial parallel rays to a real focus. For a diverging lens extend the rays backwards. Immersion in a higher-index medium reverses the lens action. A parallel oblique bundle focuses on the focal plane for a converging lens.',
          'අභිසාරී කාචයක් අක්ෂාසන්න සමාන්තර කිරණ තාත්වික නාභියකට ගෙන එයි. අපසාරී කාචයකදී කිරණ ආපස්සට දිගු කරන්න. කාචයට වඩා වැඩි වර්තනාංකයක් ඇති මාධ්‍යයක ගිල්වූ විට ක්‍රියාව මාරු වේ. ආනත සමාන්තර කිරණ කදම්බයක් අභිසාරී කාචයේ නාභි තලය මත එක් වේ.',
        ],
        'P = 1/f • 1/f = (nₗ/nₘ − 1)(1/R₁ − 1/R₂)',
      ],
    ],
  },
  {
    id: 'heat',
    grade: 12,
    title: ['Heat', 'තාපය'],
    notes: [
      [
        4,
        ['Thermal equilibrium', 'තාප සමතුලිතතාව'],
        [
          'Temperature determines the direction of spontaneous heat transfer. Bodies separately in thermal equilibrium with a third body have the same temperature. This zeroth law allows a thermometer to compare temperatures.',
          'තාපය ඉබේ ගලා යන දිශාව උෂ්ණත්වයෙන් තීරණය වේ. තෙවන වස්තුවක් සමග වෙන වෙනම තාප සමතුලිතතාවේ ඇති වස්තු දෙකක උෂ්ණත්ව සමානය. උෂ්ණත්වමානයේ පදනම මේ ශූන්‍ය නියමයයි.',
        ],
        'Tₐ = T꜀, Tᵦ = T꜀ ⇒ Tₐ = Tᵦ',
      ],
      [
        7,
        ['Temperature scales and fixed points', 'උෂ්ණත්ව පරිමාණ හා ස්ථිර ලක්ෂ්‍ය'],
        [
          'Choose a measurable property that varies reproducibly with temperature. At standard atmospheric pressure melting ice and steam over boiling water define the conventional lower and upper calibration points.',
          'උෂ්ණත්වය සමග නැවත එකම අයුරින් වෙනස් වන මැනිය හැකි ගුණයක් තෝරන්න. සම්මත වායුගෝලීය පීඩනයේදී දියවන අයිස් හා උතුරන ජලයේ හුමාලය පහළ හා ඉහළ ස්ථිර ලක්ෂ්‍ය ලබා දෙයි.',
        ],
        'T/K = θ/°C + 273.15 • 25 °C = 298.15 K',
      ],
      [
        9,
        ['Calibrating a linear thermometer', 'රේඛීය උෂ්ණත්වමානයක් ක්‍රමාංකනය'],
        [
          'Subtract the ice-point reading from the unknown reading. Divide by the full interval between fixed points. If the property is nonlinear, use a calibration curve.',
          'නොදන්නා පාඨාංකයෙන් හිමාංක පාඨාංකය අඩු කර ස්ථිර ලක්ෂ්‍ය අතර මුළු පරාසයෙන් බෙදන්න. ගුණය රේඛීය නොවේ නම් ක්‍රමාංකන වක්‍රයක් භාවිත කරන්න.',
        ],
        'θ = 100(X − X₀)/(X₁₀₀ − X₀) °C • X₀ = 2, X₁₀₀ = 22, X = 7 ⇒ θ = 25 °C',
      ],
      [
        12,
        ['Liquid-in-glass thermometer', 'වීදුරු ද්‍රව උෂ්ණත්වමානය'],
        [
          'A narrow uniform bore and a large bulb increase the rise per degree. A thin bulb wall reduces response time. Greater sensitivity reduces range at a fixed stem length.',
          'සිහින් ඒකාකාර කේශිකයක් හා විශාල බල්බයක් අංශකයකට ද්‍රව කඳේ නැගීම වැඩි කරයි. තුනී බිත්තියක් ප්‍රතිචාර කාලය අඩු කරයි. නළයේ දිග නියත විට සංවේදීතාව වැඩි කළ විට පරාසය අඩු වේ.',
        ],
        'Δh = ΔV/A • S = Δh/Δθ',
      ],
      [
        15,
        ['Constant-volume gas thermometer', 'නියත පරිමා වායු උෂ්ණත්වමානය'],
        [
          'Return the liquid level to its reference mark before each reading. Add or subtract the manometer pressure difference from atmospheric pressure according to the higher liquid level. Use absolute pressure.',
          'පාඨාංකය ගැනීමට පෙර ද්‍රව මට්ටම යොමු ලකුණට ගෙන එන්න. ද්‍රවය උස පැත්ත අනුව වායුගෝලීය පීඩනයට පීඩන වෙනස එකතු හෝ අඩු කරන්න. නිරපේක්ෂ පීඩනය යොදන්න.',
        ],
        'p = pₐₜₘ ± ρgh • T₂/T₁ = p₂/p₁',
      ],
      [
        20,
        ['Resistance thermometers and thermocouples', 'ප්‍රතිරෝධ උෂ්ණත්වමාන හා තාප යුග්ම'],
        [
          'A platinum thermometer uses resistance. A thermocouple uses the emf of dissimilar conductors with junctions at different temperatures. Keep the reference junction fixed when reading its calibration graph.',
          'ප්ලැටිනම් උෂ්ණත්වමානය ප්‍රතිරෝධය භාවිත කරයි. තාප යුග්මයක වෙනස් ලෝහ දෙකක සන්ධි වෙනස් උෂ්ණත්වවල තැබීමෙන් විද්‍යුත්ගාමක බලයක් ලැබේ. ක්‍රමාංකන ප්‍රස්තාරය කියවීමේදී යොමු සන්ධියේ උෂ්ණත්වය නියතව තබන්න.',
        ],
        'Rθ ≈ R₀(1 + αθ) • E ≈ aθ + bθ²',
      ],
      [
        24,
        ['Comparing thermometer readings', 'උෂ්ණත්වමාන පාඨාංක සැසඳීම'],
        [
          'Two linear scales agree on the fraction of the calibrated interval. For a faulty scale correct both the zero offset and the spacing of its divisions.',
          'රේඛීය පරිමාණ දෙකක ක්‍රමාංකිත පරාසයේ භාගය සමාන වේ. දෝෂ සහිත පරිමාණයක ශූන්‍ය දෝෂය හා කොටස් අතර පරතරය යන දෙකම නිවැරදි කරන්න.',
        ],
        '°C/100 = (°F − 32)/180 • (X − X₀)/(X₁₀₀ − X₀) = θ/100',
      ],
      [
        25,
        ['Expansion of solids', 'ඝන ද්‍රව්‍ය ප්‍රසාරණය'],
        [
          'For a freely expanding isotropic solid each dimension increases by the same fraction. Multiply the dimensions and neglect second-order terms to obtain the area and volume coefficients.',
          'නිදහසේ ප්‍රසාරණය වන සමදිශ ඝනයක සෑම දිශාවකම භාගික වැඩිවීම සමානය. මාන ගුණ කර දෙවන හා ඉහළ ගණයේ පද නොසලකා වර්ගඵල හා පරිමා ප්‍රසාරණ සංගුණක ලබාගන්න.',
        ],
        'ΔL = αL₀ΔT • ΔA ≈ 2αA₀ΔT • ΔV ≈ 3αV₀ΔT',
      ],
      [
        27,
        ['Deriving the area expansion coefficient', 'වර්ගඵල ප්‍රසාරණ සංගුණකය ව්‍යුත්පන්න කිරීම'],
        [
          'A rectangular sheet expands equally in all directions. Each side gains the same fractional length αΔT, so multiply both original side lengths by 1 + αΔT. When αΔT is much smaller than one, its square contributes very little. This is why the area coefficient is approximately twice the linear coefficient.',
          'සෑම දිශාවකටම එකසේ ප්‍රසාරණය වන සෘජුකෝණාස්‍රාකාර තහඩුවක් සලකන්න. එක් එක් පැත්තේ දිගේ භාගික වැඩිවීම αΔT බැවින් මුල් දිග හා පළල දෙකම 1 + αΔT න් ගුණ කරන්න. αΔT අගය එකට වඩා ඉතා කුඩා විට එහි වර්ගය නොසලකා හැරිය හැකිය. එබැවින් වර්ගඵල ප්‍රසාරණ සංගුණකය ආසන්න වශයෙන් රේඛීය ප්‍රසාරණ සංගුණකය මෙන් දෙගුණයකි.',
        ],
        'A₁ = a₁b₁ • A₂ = A₁(1 + αΔT)² = A₁(1 + 2αΔT + α²ΔT²) • β = (A₂ − A₁)/(A₁ΔT) = 2α + α²ΔT ≈ 2α',
      ],
      [
        31,
        ['Holes, gaps and bimetallic strips', 'සිදුරු, හිඩැස් හා ද්විලෝහ පටි'],
        [
          'A hole expands as if filled with the same material. Allow gaps for expansion in rails. A heated bimetallic strip bends towards the metal with the smaller coefficient.',
          'සිදුරක් එම ද්‍රව්‍යයෙන්ම පිරී ඇති සේ ප්‍රසාරණය වේ. රේල් පීලිවල ප්‍රසාරණයට හිඩැස් තබයි. රත් කළ ද්විලෝහ පටිය අඩු ප්‍රසාරණ සංගුණකය ඇති ලෝහය දෙසට නැමේ.',
        ],
        'ΔD = αD₀ΔT • ΔL₁ − ΔL₂ = L₀(α₁ − α₂)ΔT',
      ],
      [
        33,
        ['Apparent expansion of a liquid', 'ද්‍රවයක දෘශ්‍ය ප්‍රසාරණය'],
        [
          'The container also expands. Subtract the increase in capacity from the real increase of liquid volume to find overflow from a vessel initially full.',
          'බඳුනද ප්‍රසාරණය වේ. මුලින් පිරුණු බඳුනකින් පිටාර යන ද්‍රව පරිමාව සෙවීමට ද්‍රවයේ සැබෑ පරිමා වැඩිවීමෙන් බඳුනේ ධාරිතා වැඩිවීම අඩු කරන්න.',
        ],
        'γₐ = γₗ − γᵥ • ΔV = V₀(γₗ − 3α)ΔT',
      ],
      [
        35,
        ['Anomalous expansion of water', 'ජලයේ අසාමාන්‍ය ප්‍රසාරණය'],
        [
          'At ordinary pressure water contracts on heating from 0 to about 4 °C, where density is greatest. In a cooling lake, denser water sinks and a layer of ice can form on the surface.',
          'සාමාන්‍ය පීඩනයේදී 0 සිට 4 °C පමණ දක්වා රත් කරන ජලය සංකෝචනය වේ. එවිට ඝනත්වය උපරිමය. සිසිල් වන විලක වැඩි ඝනත්වයේ ජලය පහළට ගොස් මතුපිට අයිස් තට්ටුවක් සෑදිය හැකිය.',
        ],
        'ρ = m/V • V(min) ⇒ ρ(max) ≈ 1000 kg m⁻³',
      ],
      [
        39,
        ['Expansion calculations', 'ප්‍රසාරණ ගණනය කිරීම්'],
        [
          'Use the original length as the reference. To find the temperature at which a gap closes, equate the gap to the total advance of the free ends. Use a difference for rods extending in the same direction.',
          'මුල් දිග පදනම් කරගන්න. හිඩැස වැසෙන උෂ්ණත්වය සෙවීමට නිදහස් අග්‍ර දෙකේ ළංවීම් එකතුව හිඩැසට සමාන කරන්න. එකම දිශාවට දික්වන දඬු සඳහා වෙනස ගන්න.',
        ],
        'd = (L₁α₁ + L₂α₂)ΔT • α = 12 × 10⁻⁶ K⁻¹, L = 2 m, ΔT = 50 K ⇒ ΔL = 1.2 mm',
      ],
      [
        44,
        ['Changing density and liquid level', 'ඝනත්වය හා ද්‍රව මට්ටම වෙනස් වීම'],
        [
          'For fixed mass the density varies inversely with volume. Convert a small excess volume to a rise in a uniform capillary by dividing by its cross-sectional area.',
          'ස්කන්ධය නියත විට ඝනත්වය පරිමාවට ප්‍රතිලෝමව සමානුපාතිකය. ඒකාකාර කේශිකයක ද්‍රව කඳේ උස වැඩිවීම සෙවීමට අතිරික්ත පරිමාව හරස්කඩ වර්ගඵලයෙන් බෙදන්න.',
        ],
        'ρ₂ = ρ₁/(1 + γΔT) • Δh ≈ V₀(γₗ − γᵥ)ΔT/(πr²)',
      ],
      [
        47,
        ['Boyle’s law', 'බොයිල් නියමය'],
        [
          'For a fixed amount of gas at constant temperature, pressure varies inversely with volume. The pressure–volume graph is a hyperbola. Plot pressure against reciprocal volume for a straight line.',
          'නියත උෂ්ණත්වයකදී නියත වායු ප්‍රමාණයක පීඩනය පරිමාවට ප්‍රතිලෝමව සමානුපාතිකය. පීඩන පරිමා ප්‍රස්තාරය බහුවලයකි. පරිමාවේ පරස්පරයට එරෙහිව පීඩනය ඇඳි විට සරල රේඛාවක් ලැබේ.',
        ],
        'p₁V₁ = p₂V₂ • V₂ = V₁/2 ⇒ p₂ = 2p₁',
      ],
      [
        50,
        ['Charles’s law and pressure law', 'චාල්ස් නියමය හා පීඩන නියමය'],
        [
          'At fixed pressure gas volume is proportional to absolute temperature. At fixed volume pressure is proportional to absolute temperature. Convert Celsius to kelvin before using ratios.',
          'නියත පීඩනයේදී වායු පරිමාවත් නියත පරිමාවේදී පීඩනයත් නිරපේක්ෂ උෂ්ණත්වයට අනුලෝමව සමානුපාතිකය. අනුපාත ගැනීමට පෙර සෙල්සියස් කෙල්වින්වලට හරවන්න.',
        ],
        'V₁/T₁ = V₂/T₂ • p₁/T₁ = p₂/T₂',
      ],
      [
        54,
        ['Ideal gas equation', 'පරිපූර්ණ වායු සමීකරණය'],
        [
          'Combining gas laws gives a constant for each mole. Use pascals, cubic metres and kelvin with the SI gas constant. Molar mass links gas density to pressure and temperature.',
          'වායු නියම එක් කළ විට මවුලයකට නියතයක් ලැබේ. SI වායු නියතය සමග පැස්කල්, ඝන මීටර හා කෙල්වින් යොදන්න. මවුලික ස්කන්ධය මගින් ඝනත්වය, පීඩනය හා උෂ්ණත්වය සම්බන්ධ වේ.',
        ],
        'pV = nRT = NkᵦT • R ≈ 8.314 J mol⁻¹ K⁻¹ • ρ = pM/(RT)',
      ],
      [
        58,
        ['Cooling and refrigeration', 'සිසිලනය හා ශීතකරණය'],
        [
          'Evaporation at low pressure takes in heat inside a refrigerator. The compressor supplies work. At higher pressure the refrigerant condenses and rejects heat to the room before passing through the restriction.',
          'ශීතකරණයේ අඩු පීඩනයේදී වාෂ්පීකරණයෙන් ඇතුළත තාපය අවශෝෂණය වේ. සම්පීඩකය කාර්යය සපයයි. වැඩි පීඩනයේදී ශීතකාරකය ඝනීභවනය වී කාමරයට තාපය මුදාහැර පටු විවරය හරහා යයි.',
        ],
        'Qₕ = Q꜀ + W • COP = Q꜀/W',
      ],
      [
        60,
        ['Gas shared between vessels', 'භාජන අතර බෙදෙන වායුව'],
        [
          'For a sealed system conserve the total number of moles. Write a separate gas equation for each vessel when their temperatures differ. At equilibrium connected vessels have a common pressure.',
          'සංවෘත පද්ධතියක මුළු මවුල ගණන සංස්ථිතික වේ. උෂ්ණත්ව වෙනස් නම් භාජන සඳහා වෙන වෙනම වායු සමීකරණ ලියන්න. සමතුලිතතාවේදී සම්බන්ධිත භාජනවල පීඩනය සමානය.',
        ],
        'n = p₁V₁/(RT₁) + p₂V₂/(RT₂)',
      ],
      [
        62,
        ['Work in a pressure–volume diagram', 'පීඩන පරිමා ප්‍රස්තාරයක කාර්යය'],
        [
          'Work done by a gas during slow expansion is the area under the pressure–volume curve. At fixed volume the gas does no boundary work. A clockwise cycle gives positive net work.',
          'සෙමින් ප්‍රසාරණය වන වායුව කරන කාර්යය පීඩන පරිමා වක්‍රය යට වර්ගඵලයයි. නියත පරිමාවේදී සීමාව චලනය නොවේ. දක්ෂිණාවර්ත චක්‍රයක ශුද්ධ කාර්යය ධනය.',
        ],
        'W = ∫p dV • W = pΔV • 10⁵ Pa × 2 × 10⁻³ m³ = 200 J',
      ],
      [
        64,
        ['First law of thermodynamics', 'තාපගති විද්‍යාවේ පළමු නියමය'],
        [
          'Take heat supplied and work done by the gas as positive. In an adiabatic process there is no heat transfer. For an isothermal ideal gas the internal energy stays constant.',
          'ලබාදුන් තාපය හා වායුව කළ කාර්යය ධන ලෙස ගන්න. රුද්ධතාපී ක්‍රියාවලියක තාප හුවමාරුවක් නැත. පරිපූර්ණ වායුවක සමෝෂ්ණ ක්‍රියාවලියක අභ්‍යන්තර ශක්තිය නියතය.',
        ],
        'Q = ΔU + W • Q = 20 J, W = 12 J ⇒ ΔU = 8 J',
      ],
    ],
  },
  {
    id: 'magnetic-gravitational-fields',
    grade: 13,
    title: ['Magnetic and gravitational fields', 'චුම්බක හා ගුරුත්ව ක්ෂේත්‍ර'],
    notes: [
      [
        5,
        ['Magnets and field lines', 'චුම්බක හා ක්ෂේත්‍ර රේඛා'],
        [
          'Like poles repel and unlike poles attract. A compass points along the tangent to a field line. Outside a bar magnet the direction is from north to south. Closer lines indicate a stronger field.',
          'සමාන ධ්‍රැව විකර්ෂණය වේ. අසමාන ධ්‍රැව ආකර්ෂණය වේ. මාලිමාව ක්ෂේත්‍ර රේඛාවේ ස්පර්ශක දිශාවට හැරේ. දණ්ඩ චුම්බකයෙන් පිටත රේඛා උතුරින් දකුණට යයි. රේඛා ළං වන විට ක්ෂේත්‍රය ප්‍රබලය.',
        ],
        'N → S',
      ],
      [
        9,
        ['Earth’s field and neutral points', 'පෘථිවි චුම්බක ක්ෂේත්‍රය හා උදාසීන ලක්ෂ්‍ය'],
        [
          'Dip is the angle of the field to the horizontal. Declination is the angle between magnetic and geographic meridians. At a neutral point the fields being compared cancel as vectors.',
          'ආනතිය යනු ක්ෂේත්‍රය තිරස සමග සාදන කෝණයයි. චුම්බක හා භූගෝලීය මධ්‍යාහ්න රේඛා අතර කෝණය අපගමනයයි. උදාසීන ලක්ෂ්‍යයක අදාළ ක්ෂේත්‍ර දෛශිකව අවලංගු වේ.',
        ],
        'Bₕ = B cos δ • Bᵥ = B sin δ • tan δ = Bᵥ/Bₕ',
      ],
      [
        12,
        ['Oersted’s experiment', 'ඔර්ස්ටඩ්ගේ පරීක්ෂණය'],
        [
          'A current deflects a nearby compass. Point the right thumb along conventional current. Curled fingers give the field direction around the wire. Reversing current reverses the field.',
          'ධාරාවක් අසල මාලිමාවක් උත්ක්‍රමණය වේ. දකුණතේ මහපටැඟිල්ල සම්මත ධාරා දිශාවට තබන්න. නැමූ ඇඟිලි කම්බිය වටා ක්ෂේත්‍ර දිශාව පෙන්වයි. ධාරාව හැරවූ විට ක්ෂේත්‍රයත් හැරේ.',
        ],
        'I → −I ⇒ B → −B',
      ],
      [
        16,
        ['Flux density and a straight conductor', 'ස්‍රාව ඝනත්වය හා සෘජු සන්නායකය'],
        [
          'Magnetic flux through a plane depends on the angle between field and area normal. For a very long straight wire the field is inversely proportional to the perpendicular distance.',
          'තලයක් හරහා චුම්බක ස්‍රාවය ක්ෂේත්‍රය හා තලයේ අභිලම්බය අතර කෝණය මත රඳා පවතී. දිගු සෘජු කම්බියක ක්ෂේත්‍රය ලම්බ දුරට ප්‍රතිලෝමව සමානුපාතිකය.',
        ],
        'Φ = BA cos θ • 1 T = 1 Wb m⁻² • B = μ₀I/(2πr)',
      ],
      [
        19,
        ['Circular coils and arcs', 'වෘත්තාකාර දඟර හා චාප'],
        [
          'Each turn contributes to the field at the centre. An arc contributes the fraction of a circle it subtends. Radial wire segments give zero contribution at the centre.',
          'සෑම පොටක්ම කේන්ද්‍රයේ ක්ෂේත්‍රයට දායක වේ. චාපයක දායකත්වය එය ආවරණය කරන වෘත්ත භාගයට සමානුපාතිකය. අරීය කම්බි කොටස්වලින් කේන්ද්‍රයට දායකත්වයක් නැත.',
        ],
        'B = μ₀NI/(2R) • B(arc) = μ₀Iθ/(4πR) • θ = π ⇒ B = μ₀I/(4R)',
      ],
      [
        20,
        ['Why the fields of two semicircles cancel', 'අර්ධ වෘත්ත දෙකේ ක්ෂේත්‍ර එකිනෙක අවලංගු වීම'],
        [
          'Current enters a uniform circular wire at one end of a diameter and leaves at the other. Equal resistances split the current equally. The two currents circle the centre in opposite directions and give equal and opposite magnetic fields there. The straight radial leads give zero field at the centre.',
          'ඒකාකාර වෘත්තාකාර කම්බියක විෂ්කම්භයක එක් කෙළවරකින් ධාරාව ඇතුළු වී අනෙක් කෙළවරින් පිට වේ. අර්ධ වෘත්ත දෙකේ ප්‍රතිරෝධ සමාන නිසා ධාරාව සමව බෙදේ. ධාරා දෙක කේන්ද්‍රය වටා විරුද්ධ දිශාවලට ගලන බැවින් කේන්ද්‍රයේ ඇති වන සමාන හා ප්‍රතිවිරුද්ධ චුම්බක ක්ෂේත්‍ර අවලංගු වේ. අරීය සෘජු කම්බි නිසා කේන්ද්‍රයේ ක්ෂේත්‍රයක් ඇති නොවේ.',
        ],
        'I₁ = I₂ = I/2 • B₁ = μ₀I/(8r) • B₂ = −μ₀I/(8r) • B = B₁ + B₂ = 0',
      ],
      [
        22,
        ['Field along the axis of a coil', 'දඟරයක අක්ෂය ඔස්සේ චුම්බක ක්ෂේත්‍රය'],
        [
          'At axial distance x from a circular coil, the sideways field components of opposite elements cancel. The axial components add. For 10 turns of radius 0.10 m carrying 10 A, compare the field at the centre with the field one radius away along the axis.',
          'වෘත්තාකාර දඟරයක අක්ෂය මත කේන්ද්‍රයේ සිට x දුරකදී, එකිනෙකට ප්‍රතිවිරුද්ධ කම්බි කොටස් නිසා ඇතිවන ක්ෂේත්‍රවල අක්ෂයට ලම්බ සංරචක අවලංගු වේ. අක්ෂය දිගේ සංරචක එකතු වේ. අරය 0.10 m හා පොට ගණන 10 වූ දඟරයක 10 A ධාරාවක් ගලන විට කේන්ද්‍රයේ ක්ෂේත්‍රය හා අක්ෂය දිගේ අරයක දුරින් ඇති ක්ෂේත්‍රය සසඳන්න.',
        ],
        'B(0) = μ₀NI/(2r) ≈ 6.28 × 10⁻⁴ T • sin θ = r/√(r² + x²) • B(x) = B(0) sin³θ • x = r ⇒ B(r) = B(0)/(2√2) ≈ 2.22 × 10⁻⁴ T',
      ],
      [
        25,
        ['Combining magnetic fields', 'චුම්බක ක්ෂේත්‍ර එකතු කිරීම'],
        [
          'Set the direction of each contribution first. Add perpendicular components by Pythagoras. For opposite fields locate a null by equating magnitudes and checking the chosen region.',
          'පළමුව එක් එක් දායකත්වයේ දිශාව සොයන්න. ලම්බ සංරචක පයිතගරස් නියමයෙන් එක් කරන්න. ප්‍රතිවිරුද්ධ ක්ෂේත්‍රවල විශාලත්ව සමාන කර තෝරාගත් ප්‍රදේශය පරීක්ෂා කරන්න.',
        ],
        'B² = B₁² + B₂² (90°) • I₁/r₁ = I₂/r₂',
      ],
      [
        29,
        ['Force on a current', 'ධාරාවක් මත බලය'],
        [
          'A current across a magnetic field experiences a force perpendicular to the current and field. Use Fleming’s left-hand rule with conventional current. A parallel conductor experiences no magnetic force.',
          'ක්ෂේත්‍රය හරහා යන ධාරාවකට ධාරාවටත් ක්ෂේත්‍රයටත් ලම්බ බලයක් ලැබේ. සම්මත ධාරාව සමග ෆ්ලෙමින්ගේ වමත් නියමය යොදන්න. ක්ෂේත්‍රයට සමාන්තර ධාරාවකට බලයක් නැත.',
        ],
        'F = BIL sin θ • 1 T = 1 N A⁻¹ m⁻¹',
      ],
      [
        32,
        ['Inclined conductors', 'ආනත සන්නායක'],
        [
          'Only the projected wire length perpendicular to the field contributes to the force in a uniform field. Resolve the force along and normal to a slope before balancing it with other forces.',
          'ඒකාකාර ක්ෂේත්‍රයක බලයට දායක වන්නේ ක්ෂේත්‍රයට ලම්බ ප්‍රක්ෂේපිත දිගයි. අනෙක් බල සමග සමතුලිත කිරීමට පෙර ආනත තලය දිගේ හා ඊට ලම්බව බලය විභේදනය කරන්න.',
        ],
        'L⊥ = L sin θ • F = BIL⊥',
      ],
      [
        36,
        ['Parallel currents', 'සමාන්තර ධාරා'],
        [
          'The field of one long wire acts on the other. Parallel currents in the same direction attract. Opposite currents repel. Each wire experiences an equal and opposite force.',
          'එක් දිගු කම්බියක ක්ෂේත්‍රය අනෙක් කම්බිය මත ක්‍රියා කරයි. එකම දිශාවේ සමාන්තර ධාරා ආකර්ෂණය වන අතර විරුද්ධ දිශාවල ධාරා විකර්ෂණය වේ. බල දෙක සමාන හා ප්‍රතිවිරුද්ධය.',
        ],
        'F/L = μ₀I₁I₂/(2πd)',
      ],
      [
        39,
        ['Torque on a coil', 'දඟරයක් මත බල ඝූර්ණය'],
        [
          'Opposite forces on a rectangular coil form a couple. Use the angle between the field and the normal to the coil. Torque is greatest when the plane is parallel to the field.',
          'සෘජුකෝණාස්‍රාකාර දඟරයේ විරුද්ධ බල දෙක යුග්මයක් සාදයි. ක්ෂේත්‍රය හා දඟර තලයේ අභිලම්බය අතර කෝණය ගන්න. තලය ක්ෂේත්‍රයට සමාන්තර විට ඝූර්ණය උපරිමය.',
        ],
        'τ = NBIA sin θ • τₘₐₓ = NBIA',
      ],
      [
        42,
        ['Lorentz force', 'ලොරෙන්ට්ස් බලය'],
        [
          'For a moving charge the magnetic force is perpendicular to velocity and does no work. Reverse the positive-charge force direction for an electron. Crossed electric and magnetic forces can select one speed.',
          'චලනය වන ආරෝපණයක චුම්බක බලය ප්‍රවේගයට ලම්බ නිසා කාර්යයක් නොකරයි. ඉලෙක්ට්‍රෝනයකට ධන ආරෝපණයේ බල දිශාව මාරු කරන්න. එකිනෙකට ලම්බ විද්‍යුත් හා චුම්බක ක්ෂේත්‍රවලින් එක් වේගයක් තෝරාගත හැකිය.',
        ],
        'F = q(E + v × B) • qE = qvB ⇒ v = E/B',
      ],
      [
        46,
        ['Circular and helical motion', 'වෘත්තාකාර හා හෙලික්සීය චලිතය'],
        [
          'The perpendicular velocity component produces circular motion. The parallel component remains constant, giving a helix. For a nonrelativistic particle the period is independent of speed.',
          'ප්‍රවේගයේ ලම්බ සංරචකයෙන් වෘත්ත චලිතය ලැබේ. සමාන්තර සංරචකය නියත නිසා හෙලික්සීය පථයක් ලැබේ. සාපේක්ෂතාවාදී බලපෑම් නොසලකන විට ආවර්ත කාලය වේගයෙන් ස්වායත්තය.',
        ],
        'r = mv⊥/(abs(q)B) • T = 2πm/(abs(q)B) • pitch = v∥T',
      ],
      [
        49,
        ['Hall effect', 'හෝල් ආචරණය'],
        [
          'Charge carriers deflect to one side of a current-carrying strip. The transverse electric field grows until electric and magnetic forces balance. The voltage polarity helps identify the carrier sign. In the formula for the magnitude, n is the carrier density, e the magnitude of each carrier’s charge and t the strip thickness.',
          'ධාරාව ගෙන යන පටියක ආරෝපණ වාහක එක් පසකට හැරේ. විද්‍යුත් හා චුම්බක බල සමතුලිත වන තෙක් හරස් විද්‍යුත් ක්ෂේත්‍රය වැඩි වේ. වෝල්ටීයතාවේ ධ්‍රැවීයතාවෙන් වාහක ලකුණ හඳුනාගත හැකිය. මෙහි n වාහක සංඛ්‍යා ඝනත්වය ද e වාහකයක ආරෝපණයේ විශාලත්වය ද t පටියේ ඝනකම ද වේ.',
        ],
        'E = v_dB • Vₕ = Bv_dw • abs(Vₕ) = BI/(n × e × t)',
      ],
      [
        54,
        ['Faraday’s and Lenz’s laws', 'ෆැරඩේ හා ලෙන්ස් නියම'],
        [
          'An emf is induced when flux linkage changes. Faster movement, more turns or a stronger field increases the emf for the same geometry. The induced current opposes the change producing it.',
          'ස්‍රාව බැඳිය වෙනස් වන විට විද්‍යුත්ගාමක බලයක් ප්‍රේරණය වේ. එකම සැකැස්මේදී වේගය, පොට ගණන හෝ ක්ෂේත්‍රය වැඩි කිරීමෙන් එය වැඩි වේ. ප්‍රේරිත ධාරාව එයට හේතු වූ වෙනසට විරුද්ධ වේ.',
        ],
        'ε = −d(NΦ)/dt • ε(avg) = −NΔΦ/Δt',
      ],
      [
        58,
        ['Motional emf', 'චලිතයෙන් ප්‍රේරිත විද්‍යුත්ගාමක බලය'],
        [
          'A rod moving across a field separates charges. When the rod, field and velocity are mutually perpendicular, the swept area per second is length times speed. In a closed circuit the current creates a resisting force.',
          'ක්ෂේත්‍රයක් හරහා යන දණ්ඩක ආරෝපණ වෙන් වේ. දණ්ඩ, ක්ෂේත්‍රය හා ප්‍රවේගය අන්‍යෝන්‍යව ලම්බ විට තත්පරයකට ආවරණය කරන වර්ගඵලය දිග හා වේගයේ ගුණිතයයි. සංවෘත පරිපථයක ධාරාව ප්‍රතිරෝධී බලයක් ඇති කරයි.',
        ],
        'ε = BLv • I = BLv/R • Fv = I²R',
      ],
      [
        63,
        ['Moving loops and rotating rods', 'චලනය වන පුඩු හා භ්‍රමණය වන දඬු'],
        [
          'A rigid loop moving wholly within a steady uniform field has constant flux. Entry and exit give opposite emf pulses. For a rod rotating about one end each small length moves at its own speed.',
          'සම්පූර්ණයෙන්ම නියත ඒකාකාර ක්ෂේත්‍රයක් තුළ ගමන් කරන දැඩි පුඩුවක ස්‍රාවය නියතය. ඇතුළුවීම හා පිටවීම ප්‍රතිවිරුද්ධ ස්පන්ද ලබා දෙයි. එක් අගක් වටා භ්‍රමණය වන දණ්ඩක එක් එක් කොටසේ වේගය වෙනස්ය.',
        ],
        'v = ωr • ε = ∫₀ᴸ Bωr dr = ½BωL²',
      ],
      [
        67,
        ['Induced charge and energy', 'ප්‍රේරිත ආරෝපණය හා ශක්තිය'],
        [
          'For a circuit with constant resistance and negligible inductance the total charge transferred depends on the flux change. Doubling the speed increases current but shortens its duration.',
          'නියත ප්‍රතිරෝධයක් හා නොසලකා හැකි ප්‍රේරකතාවක් ඇති පරිපථයක ගලා ගිය ආරෝපණය ස්‍රාව වෙනස මත රඳා පවතී. වේගය දෙගුණ කිරීමෙන් ධාරාව වැඩි වුවත් කාලය අඩු වේ.',
        ],
        'Q = ∫I dt = −NΔΦ/R • P = ε²/R',
      ],
      [
        70,
        ['Magnetic braking', 'චුම්බක තිරිංග'],
        [
          'A conductor sliding down rails in a field develops an opposing magnetic force proportional to speed. At terminal speed the force balances the driving component. Mechanical energy becomes thermal energy.',
          'ක්ෂේත්‍රයක පීලි දිගේ ලිස්සන සන්නායකයක වේගයට සමානුපාතික ප්‍රතිවිරුද්ධ බලයක් හටගනී. අන්ත ප්‍රවේගයේදී එය ධාවක බලය සමතුලිත කරයි. යාන්ත්‍රික ශක්තිය තාප ශක්තියට හැරේ.',
        ],
        'F = B²L²v/R • vₜ = mgR/(B²L²)',
      ],
      [
        74,
        ['Moving-coil galvanometer', 'චල දඟර ගැල්වනෝමීටරය'],
        [
          'A soft-iron core and curved poles give a radial field. The magnetic couple balances spring torque. A light coil and eddy-current damping help the pointer settle quickly.',
          'මෘදු යකඩ හරයක් හා වක්‍ර ධ්‍රැව මගින් අරීය ක්ෂේත්‍රයක් ලැබේ. චුම්බක යුග්මය දුන්නේ ඝූර්ණය සමතුලිත කරයි. සැහැල්ලු දඟරය හා සුළි ධාරා අවමන්දනය දර්ශකය ඉක්මනින් නිශ්චල කරයි.',
        ],
        'NBIA = κθ • θ/I = NBA/κ',
      ],
      [
        77,
        ['Alternating current and rms', 'ප්‍රත්‍යාවර්ත ධාරාව හා වර්ග මධ්‍යන්‍ය මූලය'],
        [
          'The rms current gives the same average heating as a steady current of that value in the same resistor. For a sinusoid the average over one cycle is zero but its mean square is positive.',
          'එකම ප්‍රතිරෝධයේ සමාන සාමාන්‍ය තාපන බලපෑමක් දෙන සරල ධාරා අගය සඵල අගයයි. සයිනාකාර ධාරාවක වටයක සාමාන්‍යය ශූන්‍ය වුවත් වර්ගයේ සාමාන්‍යය ධනය.',
        ],
        'Iᵣₘₛ = I₀/√2 • Vᵣₘₛ = V₀/√2 • P = Iᵣₘₛ²R',
      ],
      [
        81,
        ['AC generator', 'ප්‍රත්‍යාවර්ත ධාරා ජනකය'],
        [
          'Slip rings connect a rotating coil to the external circuit. Flux is maximal when the emf is zero. The emf peaks as the normal passes through a right angle to the field.',
          'ස්ලිප් වළලු භ්‍රමණය වන දඟරය බාහිර පරිපථයට සම්බන්ධ කරයි. ස්‍රාවය උපරිම විට විද්‍යුත්ගාමක බලය ශූන්‍යය. දඟරයේ අභිලම්බය ක්ෂේත්‍රයට ලම්බ වන විට එය උපරිම වේ.',
        ],
        'NΦ = NBA cos ωt • ε = NBAω sin ωt',
      ],
      [
        86,
        ['Transformers and transmission', 'පරිණාමක හා විදුලි සම්ප්‍රේෂණය'],
        [
          'Alternating primary current creates a changing flux linking both windings. Laminations reduce eddy currents. Raising transmission voltage reduces current and line loss at a given power.',
          'ප්‍රාථමික දඟරයේ ප්‍රත්‍යාවර්ත ධාරාව දඟර දෙකම බැඳෙන විචල්‍ය ස්‍රාවයක් සාදයි. තහඩු කළ හරය සුළි ධාරා අඩු කරයි. එකම ක්ෂමතාවට සම්ප්‍රේෂණ වෝල්ටීයතාව වැඩි කිරීමෙන් ධාරාව හා රැහැන් හානිය අඩු වේ.',
        ],
        'Vₛ/Vₚ = Nₛ/Nₚ ≈ Iₚ/Iₛ • P(loss) = I²R',
      ],
      [
        90,
        ['DC generator and motor', 'සරල ධාරා ජනකය හා මෝටරය'],
        [
          'A split-ring commutator reverses the coil connections every half-turn. In a motor this keeps torque in one sense. Rotation induces a back emf that limits running current.',
          'විභක්ත වළලු පරිවර්තකය සෑම අර්ධ වටයකම දඟර සම්බන්ධතා මාරු කරයි. මෝටරයක ඝූර්ණ දිශාව එමගින් රැකේ. භ්‍රමණයෙන් ප්‍රේරණය වන ප්‍රති විද්‍යුත්ගාමක බලය ධාරාව සීමා කරයි.',
        ],
        'V = Eᵦ + IR • P(mech) ≈ EᵦI',
      ],
      [
        92,
        ['Current balance', 'ධාරා තුලාව'],
        [
          'Restore the balance after switching on current by adjusting the balancing mass. Equate moments about the pivot. At fixed field and active length a plot of balancing force against current is linear.',
          'ධාරාව යැවූ පසු ස්කන්ධය වෙනස් කර තුලාව යළි සමතුලිත කරන්න. අචල ලක්ෂ්‍යය වටා ඝූර්ණ සමාන කරන්න. ක්ෂේත්‍රය හා සක්‍රිය දිග නියත විට බල ධාරා ප්‍රස්තාරය රේඛීයය.',
        ],
        'BILd₁ = mgd₂',
      ],
      [
        96,
        ['Newton’s law of gravitation', 'නිව්ටන්ගේ ගුරුත්වාකර්ෂණ නියමය'],
        [
          'Two point masses attract along the line joining them. For separate uniform spheres use centre-to-centre separation. Gravitational field strength is force per unit test mass. For two point masses of 100 kg each, separated by 0.10 m, the forces on them are equal and opposite. Doubling their separation reduces each force to one quarter.',
          'ලක්ෂ්‍ය ස්කන්ධ දෙකක් ඒවා යා කරන රේඛාව ඔස්සේ ආකර්ෂණය වේ. වෙන්ව ඇති ඒකාකාර ගෝල සඳහා කේන්ද්‍ර අතර දුර ගන්න. ඒකක පරීක්ෂක ස්කන්ධයකට ඇති බලය ගුරුත්ව ක්ෂේත්‍ර තීව්‍රතාවයි. එකිනෙකින් 0.10 m දුරින් ඇති 100 kg බැගින් වූ ලක්ෂ්‍ය ස්කන්ධ දෙක මත ක්‍රියා කරන බල විශාලත්වයෙන් සමාන වන අතර දිශාවෙන් ප්‍රතිවිරුද්ධ වේ. දුර දෙගුණ කළ විට එක් එක් බලය මුල් අගයෙන් හතරෙන් එකකි.',
        ],
        'F = GMm/r² • G ≈ 6.67 × 10⁻¹¹ N m² kg⁻² • g = F/m • F = 6.67 × 10⁻¹¹ × 100²/0.10² = 6.67 × 10⁻⁵ N • F(2r) = F(r)/4',
      ],
      [
        99,
        ['Variation of gravity', 'ගුරුත්ව ත්වරණයේ වෙනස'],
        [
          'Outside a sphere the field decreases with the square of radial distance. Inside a uniform sphere only the enclosed mass contributes to the net field. Gravity vanishes at its centre.',
          'ගෝලයෙන් පිටත ක්ෂේත්‍රය අරීය දුරේ වර්ගයට ප්‍රතිලෝමව සමානුපාතිකය. ඒකාකාර ගෝලයක් තුළ අදාළ අරයට ඇතුළත් ස්කන්ධය පමණක් ශුද්ධ ක්ෂේත්‍රයට දායක වේ. කේන්ද්‍රයේදී එය ශූන්‍යය.',
        ],
        'gₕ/g₀ = [R/(R + h)]² • gᵣ/g₀ = r/R (r ≤ R)',
      ],
      [
        103,
        ['Gravitational potential', 'ගුරුත්ව විභවය'],
        [
          'Choose zero potential at infinity. Potential is work per unit mass by an external agent bringing a mass slowly from infinity. Field strength along a coordinate is the negative potential gradient.',
          'අනන්තයේ විභවය ශූන්‍ය ලෙස ගන්න. ඒකක ස්කන්ධයක් අනන්තයේ සිට සෙමින් ගෙන ඒමට බාහිර බලය කරන කාර්යය විභවයයි. අදාළ දිශාවේ ක්ෂේත්‍ර තීව්‍රතාව විභව අනුක්‍රමණයේ ඍණ අගයයි.',
        ],
        'V = −GM/r • U = mV • gᵣ = −dV/dr',
      ],
      [
        106,
        ['Escape speed and orbital energy', 'වියෝග ප්‍රවේගය හා කක්ෂීය ශක්තිය'],
        [
          'For minimum escape speed the final speed at infinity is zero. For a circular orbit equate gravity to the centripetal force. Orbital energy is negative for a bound orbit.',
          'අවම වියෝග ප්‍රවේගයේදී අනන්තයේ අවසාන වේගය ශූන්‍ය වේ. වෘත්ත කක්ෂයක ගුරුත්වාකර්ෂණය කේන්ද්‍රාභිසාරී බලයට සමාන කරන්න. බැඳුණු කක්ෂයේ මුළු ශක්තිය ඍණය.',
        ],
        'vₑ = √(2GM/r) • vₒ = √(GM/r) • E = −GMm/(2r)',
      ],
      [
        109,
        ['Satellites and orbital periods', 'චන්ද්‍රිකා හා කක්ෂීය ආවර්ත කාලය'],
        [
          'Measure orbital radius from Earth’s centre. A geostationary satellite travels east in a circular equatorial orbit with Earth’s rotation period. Subtract Earth’s radius to obtain altitude.',
          'කක්ෂ අරය පෘථිවි කේන්ද්‍රයෙන් මනින්න. භූස්ථාවර චන්ද්‍රිකාවක් සමක තලයේ වෘත්ත කක්ෂයක නැගෙනහිරට පෘථිවි භ්‍රමණ කාලයෙන් වටයක් යයි. උස සෙවීමට පෘථිවි අරය අඩු කරන්න.',
        ],
        'T² = 4π²r³/(GM) • h = r − R • T ≈ 86 164 s',
      ],
      [
        110,
        ['Energy of three masses', 'ස්කන්ධ තුනක ශක්තිය'],
        [
          'Assemble the system from infinity one mass at a time. The first mass requires no work. Include each pair once when summing the interactions.',
          'අනන්තයේ සිට එකවර එක ස්කන්ධයක් බැගින් ගෙන පද්ධතිය සාදන්න. පළමු ස්කන්ධයට කාර්යයක් අවශ්‍ය නැත. ශක්තිය එකතු කිරීමේදී සෑම යුගලයක්ම වරක් පමණක් ගන්න.',
        ],
        'U = −G(m₁m₂/r₁₂ + m₁m₃/r₁₃ + m₂m₃/r₂₃)',
      ],
    ],
  },
  {
    id: 'electric-fields',
    grade: 13,
    title: ['Electric fields', 'විද්‍යුත් ක්ෂේත්‍ර'],
    notes: [
      [
        4,
        ['Force fields and inverse squares', 'බල ක්ෂේත්‍ර හා ප්‍රතිලෝම වර්ග නියමය'],
        [
          'A field assigns a force per unit test quantity to each point. Gravitational forces attract. Electric forces may attract or repel. Doubling the distance between point sources quarters the force.',
          'ක්ෂේත්‍රයක් එක් එක් ලක්ෂ්‍යයේ ඒකක පරීක්ෂක රාශියකට බලයක් ලබා දෙයි. ගුරුත්ව බල ආකර්ෂණීයයි. විද්‍යුත් බල ආකර්ෂණීය හෝ විකර්ෂණීය වේ. ලක්ෂ්‍ය ප්‍රභව අතර දුර දෙගුණ කළ විට බලය හතරෙන් එකකි.',
        ],
        'F ∝ 1/r² • F(2r) = F(r)/4',
      ],
      [
        7,
        ['Potential energy in a radial field', 'අරීය ක්ෂේත්‍රයක විභව ශක්තිය'],
        [
          'The area under a radial force–distance graph gives work by the field. Potential energy changes by the negative of that work. With zero at infinity gravitational potential energy is negative.',
          'අරීය බල දුර ප්‍රස්තාරය යට වර්ගඵලය ක්ෂේත්‍රය කරන කාර්යයයි. විභව ශක්ති වෙනස එහි ඍණ අගයයි. අනන්තයේ ශූන්‍යය ගත් විට ගුරුත්ව විභව ශක්තිය ඍණය.',
        ],
        'ΔU = −W • U = −GMm/r',
      ],
      [
        11,
        ['Charge and Coulomb’s law', 'ආරෝපණ හා කූලෝම් නියමය'],
        [
          'A body gains negative charge by gaining electrons. Net charge occurs in whole multiples of the elementary charge. The force between two stationary point charges acts along their joining line.',
          'ඉලෙක්ට්‍රෝන ලැබීමෙන් වස්තුවක් ඍණව ආරෝපණය වේ. ශුද්ධ ආරෝපණය මූලික ආරෝපණයේ පූර්ණ ගුණිතයකි. නිශ්චල ලක්ෂ්‍ය ආරෝපණ අතර බලය ඒවා යා කරන රේඛාව දිගේ ක්‍රියා කරයි.',
        ],
        'Q = ne • e ≈ 1.602 × 10⁻¹⁹ C • F = k abs(q₁q₂)/r² • k = 1/(4πε₀)',
      ],
      [
        15,
        ['Direction and strength of a field', 'ක්ෂේත්‍ර දිශාව හා තීව්‍රතාව'],
        [
          'Field lines leave positive charges and enter negative charges. The force on a small positive test charge defines field direction. The force on an electron points the other way.',
          'ක්ෂේත්‍ර රේඛා ධන ආරෝපණවලින් පිටවී ඍණ ආරෝපණවලට ඇතුළු වේ. කුඩා ධන පරීක්ෂක ආරෝපණයකට ඇති බලයේ දිශාව ක්ෂේත්‍ර දිශාවයි. ඉලෙක්ට්‍රෝනයක් මත බලය විරුද්ධ දිශාවටය.',
        ],
        'E = F/q • 1 N C⁻¹ = 1 V m⁻¹',
      ],
      [
        18,
        ['Superposition and electric flux', 'අධිස්ථාපනය හා විද්‍යුත් ස්‍රාවය'],
        [
          'Add field contributions as vectors. For a uniform field and flat surface only the component normal to the area contributes to electric flux. Reversing the surface normal changes its sign.',
          'ක්ෂේත්‍ර දායකත්ව දෛශික ලෙස එක් කරන්න. ඒකාකාර ක්ෂේත්‍රයක සමතල පෘෂ්ඨයක් හරහා ස්‍රාවයට දායක වන්නේ ඊට ලම්බ සංරචකයයි. අභිලම්බ දිශාව හැරවීමෙන් ලකුණ මාරු වේ.',
        ],
        'E = kQ/r² • Φ = EA cos θ',
      ],
      [
        22,
        ['Gauss’s law and conductors', 'ගවුස් නියමය හා සන්නායක'],
        [
          'Net outward flux through a closed surface depends on enclosed charge. Inside conducting material in electrostatic equilibrium the field is zero. Just outside the surface it is normal to the surface.',
          'සංවෘත පෘෂ්ඨයක් හරහා පිටතට ශුද්ධ ස්‍රාවය ඇතුළත් ආරෝපණය මත රඳා පවතී. ස්ථිර විද්‍යුත් සමතුලිතතාවේ සන්නායක ද්‍රව්‍යය තුළ ක්ෂේත්‍රය ශූන්‍යය. පිටත ආසන්නයේ එය පෘෂ්ඨයට ලම්බය.',
        ],
        '∮E·dA = Qᵢₙ/ε₀ • E(out) = σ/ε₀',
      ],
      [
        23,
        ['Field inside and outside a charged sphere', 'ආරෝපිත ගෝලයක් ඇතුළත හා පිටත ක්ෂේත්‍රය'],
        [
          'Compare a conducting sphere at electrostatic equilibrium with an insulating sphere carrying charge uniformly throughout its volume. Both have radius 0.10 m and charge +10 μC. At 0.05 m the conductor has zero field, while the insulator encloses one eighth of its total charge. At 0.20 m both fields are the same and point outwards.',
          'ස්ථිති විද්‍යුත් සමතුලිතතාවේ ඇති සන්නායක ගෝලයක් සහ පරිමාව පුරා ආරෝපණය ඒකාකාරව පැතිර ඇති පරිවාරක ගෝලයක් සසඳන්න. දෙකේම අරය 0.10 m හා ආරෝපණය +10 μC වේ. කේන්ද්‍රයේ සිට 0.05 m දී සන්නායකයේ ක්ෂේත්‍රය ශූන්‍යය. පරිවාරකයේ එම අරය තුළ මුළු ආරෝපණයෙන් අටෙන් එකක් ඇත. 0.20 m දී ක්ෂේත්‍ර දෙකම සමාන වන අතර අරීයව පිටතට යොමු වේ.',
        ],
        'Qᵣ = Q(r/R)³ • E(0.05) = kQr/R³ = 4.5 × 10⁶ N C⁻¹ • E(0.20) = kQ/r² = 2.25 × 10⁶ N C⁻¹',
      ],
      [
        24,
        ['Three regions around oppositely charged shells', 'ප්‍රතිවිරුද්ධ ආරෝපණ සහිත කබොලු අවට කලාප තුන'],
        [
          'Two thin concentric spherical shells of radii 10 and 20 cm carry +8 μC and −8 μC respectively. Draw a Gaussian sphere of radius 5, 15 or 30 cm. It encloses no charge, only the positive charge, or both charges respectively. Between the shells the field points outwards.',
          'අරය 10 cm හා 20 cm වූ ඒකකේන්ද්‍රීය තුනී ගෝල කබොලු දෙකක පිළිවෙළින් +8 μC හා −8 μC ආරෝපණ ඇත. අරය 5, 15 හා 30 cm වන ගෝලීය ගවුස් පෘෂ්ඨ අඳින්න. පළමුවැන්න තුළ ආරෝපණ නැත. දෙවැන්න තුළ ධන ආරෝපණය පමණක් ද තුන්වැන්න තුළ ආරෝපණ දෙකම ද ඇත. කබොලු අතර ක්ෂේත්‍රය අරීයව පිටතට යොමු වේ.',
        ],
        'E(5 cm) = 0 • E(15 cm) = 9 × 10⁹ × 8 × 10⁻⁶/0.15² = 3.2 × 10⁶ N C⁻¹ • E(30 cm) = 0',
      ],
      [
        26,
        ['Changing the net charge on two shells', 'කබොලු දෙකේ ශුද්ධ ආරෝපණය වෙනස් කිරීම'],
        [
          'Keep the same radii of 10 and 20 cm. Place −10 μC on the inner shell and +20 μC on the outer one. Take the outward radial direction as positive. The field now points inwards between the shells and outwards beyond the outer shell, where the enclosed charge is +10 μC.',
          'අරය 10 cm හා 20 cm ලෙසම තබා ඇතුළු කබොලට −10 μC ද පිටත කබොලට +20 μC ද ලබා දෙන්න. අරීයව පිටතට දිශාව ධන ලෙස ගන්න. දැන් කබොලු අතර ක්ෂේත්‍රය ඇතුළතට යොමු වේ. කබොලු දෙකම වට කරන පෘෂ්ඨයකට ඇතුළත් ශුද්ධ ආරෝපණය +10 μC බැවින් පිටත ක්ෂේත්‍රය අරීයව පිටතට යොමු වේ.',
        ],
        'E(5 cm) = 0 • E(15 cm) = 9 × 10⁹ × (−10 × 10⁻⁶)/0.15² = −4 × 10⁶ N C⁻¹ • E(30 cm) = 9 × 10⁹ × 10 × 10⁻⁶/0.30² = 1 × 10⁶ N C⁻¹',
      ],
      [
        29,
        ['Uniformly charged solid sphere', 'ඒකාකාරව ආරෝපිත ඝන ගෝලය'],
        [
          'For uniform volume charge density the enclosed charge varies as radius cubed. The field grows linearly up to the surface and follows the inverse-square law outside. A conducting sphere has zero internal field.',
          'ඒකාකාර පරිමා ආරෝපණ ඝනත්වයකදී ඇතුළත් ආරෝපණය අරයේ ඝනයට සමානුපාතිකය. ක්ෂේත්‍රය මතුපිට තෙක් රේඛීයව වැඩි වී පිටතදී ප්‍රතිලෝම වර්ග නියමය පිළිපදියි. සන්නායක ගෝලයක් තුළ ක්ෂේත්‍රය ශූන්‍යය.',
        ],
        'Qᵢₙ = Q(r/R)³ • E = kQr/R³ (r ≤ R)',
      ],
      [
        32,
        ['Plane sheets and parallel plates', 'තල පත්‍ර හා සමාන්තර තහඩු'],
        [
          'An infinite uniform sheet produces equal field magnitudes on both sides. Fields from two opposite sheets add between them and cancel outside. Neglect edge effects for closely spaced large plates.',
          'අනන්ත ඒකාකාර පත්‍රයක දෙපස ක්ෂේත්‍ර විශාලත්ව සමානය. ප්‍රතිවිරුද්ධ පත්‍ර දෙකේ ක්ෂේත්‍ර අතරදී එකතු වී පිටතදී අවලංගු වේ. සමීප විශාල තහඩුවල දාර ආචරණ නොසලකන්න.',
        ],
        'E₁ = σ/(2ε₀) • E = σ/ε₀ = V/d',
      ],
      [
        34,
        ['Potential and work', 'විභවය හා කාර්යය'],
        [
          'Potential is energy per unit positive charge. Add potentials with their signs as scalars. Along an equipotential surface the field does no work.',
          'ඒකක ධන ආරෝපණයක විභව ශක්තිය විභවයයි. විභව ලකුණු සහිතව අදිශ ලෙස එක් කරන්න. සමවිභව පෘෂ්ඨයක් දිගේ ක්ෂේත්‍රය කාර්යයක් නොකරයි.',
        ],
        'V = Σkqᵢ/rᵢ • ΔU = qΔV • Eₓ = −dV/dx',
      ],
      [
        37,
        ['Capacitance and geometry', 'ධාරිතාව හා ජ්‍යාමිතිය'],
        [
          'Capacitance is charge per potential difference. A larger overlapping area raises capacitance. Increasing plate separation reduces it. For an isolated charged capacitor the voltage rises as the plates separate.',
          'ධාරිතාව යනු ඒකක විභව අන්තරයකට ඇති ආරෝපණයයි. අතිච්ඡාදිත වර්ගඵලය වැඩි කළ විට ධාරිතාව වැඩි වේ. තහඩු අතර දුර වැඩි කළ විට එය අඩු වේ. හුදෙකලා ආරෝපිත ධාරිත්‍රකයක එවිට වෝල්ටීයතාව වැඩි වේ.',
        ],
        'C = Q/V • C = εA/d • 1 F = 1 C V⁻¹',
      ],
      [
        41,
        ['Dielectric insertion', 'පාරවිද්‍යුත් ද්‍රව්‍යයක් ඇතුළු කිරීම'],
        [
          'A dielectric filling the gap increases capacitance by its relative permittivity. With the battery connected voltage is fixed and charge increases. Once disconnected charge stays fixed and voltage falls.',
          'හිඩැස පුරවන පාරවිද්‍යුත් ද්‍රව්‍යයක සාපේක්ෂ පාරවේද්‍යතාව අනුව ධාරිතාව වැඩි වේ. බැටරිය සම්බන්ධ විට විභව අන්තරය නියතව ආරෝපණය වැඩි වේ. විසන්ධි කර ඇති විට ආරෝපණය නියතව විභව අන්තරය අඩු වේ.',
        ],
        'C′ = εᵣC • Q′ = εᵣQ (V fixed) • V′ = V/εᵣ (Q fixed)',
      ],
      [
        44,
        ['Stored energy and charge sharing', 'ගබඩා ශක්තිය හා ආරෝපණ බෙදීම'],
        [
          'The area under a voltage–charge graph is the work of charging. When isolated capacitors are joined in parallel, conserve signed charge and use the common final voltage. Stored energy may decrease.',
          'වෝල්ටීයතා ආරෝපණ ප්‍රස්තාරය යට වර්ගඵලය ආරෝපණ කාර්යයයි. හුදෙකලා ධාරිත්‍රක සමාන්තරව යා කළ විට ලකුණු සහිත ආරෝපණය සංස්ථිතික කර අවසාන පොදු වෝල්ටීයතාව ගන්න. ගබඩා ශක්තිය අඩු විය හැකිය.',
        ],
        'U = ½QV = ½CV² = Q²/(2C) • V𝒻 = (Q₁ + Q₂)/(C₁ + C₂)',
      ],
      [
        48,
        ['Spherical conductors and shielding', 'ගෝලීය සන්නායක හා ආවරණය'],
        [
          'An isolated conducting sphere is equipotential. Joining distant spheres by a wire equalises potential. The smaller sphere then has the higher surface field. A closed conductor shields an empty cavity from external static fields.',
          'හුදෙකලා සන්නායක ගෝලයක් සමවිභවය. ඈත ගෝල කම්බියකින් යා කළ විට විභව සමාන වේ. කුඩා ගෝලයේ මතුපිට ක්ෂේත්‍රය වැඩිය. සංවෘත සන්නායකය හිස් කුහරය බාහිර ස්ථිර ක්ෂේත්‍රවලින් ආවරණය කරයි.',
        ],
        'C = 4πε₀R • Q₁/R₁ = Q₂/R₂ • E = V/R',
      ],
      [
        51,
        ['Capacitor networks', 'ධාරිත්‍රක ජාල'],
        [
          'Parallel capacitors share voltage and charges add. In a simple series chain initially uncharged internal junctions remain neutral. Alternating connections to n identical parallel plates make n − 1 active gaps.',
          'සමාන්තර ධාරිත්‍රකවල වෝල්ටීයතාව සමාන අතර ආරෝපණ එක් වේ. ශ්‍රේණිගත දාමයේ මුලින් උදාසීන අභ්‍යන්තර සන්ධි උදාසීනව පවතී. මාරුවෙන් මාරුවට සම්බන්ධ කළ තහඩු n සඳහා සක්‍රිය හිඩැස් n − 1 ඇත.',
        ],
        'Cₚ = ΣCᵢ • 1/Cₛ = Σ(1/Cᵢ) • C = (n − 1)εA/d',
      ],
    ],
  },
  {
    id: 'electricity',
    grade: 13,
    title: ['Current electricity', 'ධාරා විද්‍යුතය'],
    notes: [
      [
        5,
        ['Conductors and charge carriers', 'සන්නායක හා ආරෝපණ වාහක'],
        [
          'Free electrons carry current in metals. Positive and negative ions carry current in electrolytes. Conventional current follows positive charge flow, opposite to electron drift.',
          'ලෝහවල නිදහස් ඉලෙක්ට්‍රෝනත් විද්‍යුත් විච්ඡේද්‍යවල ධන හා ඍණ අයනත් ධාරාව ගෙන යයි. සම්මත ධාරාව ධන ආරෝපණ ගමන් දිශාවටත් ඉලෙක්ට්‍රෝන ප්ලාවිතයට විරුද්ධවත් වේ.',
        ],
        '1 A = 1 C s⁻¹ • Q = Ne',
      ],
      [
        8,
        ['Current and drift velocity', 'ධාරාව හා ප්ලාවිත ප්‍රවේගය'],
        [
          'Current is the rate of charge flow. In time t, carriers in a cylinder of length vᵈt cross the section. Multiply the cylinder volume by carrier density and charge per carrier.',
          'ධාරාව යනු ආරෝපණ ගලා යාමේ ශීඝ්‍රතාවයි. t කාලයකදී vᵈt දිග සිලින්ඩරයක වාහක හරස්කඩ පසු කරයි. එහි පරිමාව වාහක ඝනත්වයෙන් හා එක් වාහකයක ආරෝපණයෙන් ගුණ කරන්න.',
        ],
        'I = ΔQ/Δt • I = nAev_d • J = I/A',
      ],
      [
        11,
        ['Time and charge calculations', 'කාලය හා ආරෝපණය ගණනය'],
        [
          'Convert hours to seconds and square millimetres to square metres. Once current is known, calculate drift speed and the time needed to move a given distance.',
          'පැය තත්පරවලටත් වර්ග මිලිමීටර වර්ග මීටරවලටත් හරවන්න. ධාරාවෙන් ප්ලාවිත වේගය හා දී ඇති දුර ගමන් කිරීමට ගතවන කාලය සොයන්න.',
        ],
        '45 C / 4500 s = 0.01 A • 10 mm² = 10⁻⁵ m² • t = nAeL/I',
      ],
      [
        14,
        ['Resistance and characteristic graphs', 'ප්‍රතිරෝධය හා ලාක්ෂණික ප්‍රස්තාර'],
        [
          'Resistance at an operating point is the ratio of voltage to current. The slope of a straight V against I graph through the origin gives constant resistance. Reversing the axes gives conductance.',
          'ක්‍රියාකාරී ලක්ෂ්‍යයක ප්‍රතිරෝධය වෝල්ටීයතාව හා ධාරාව අතර අනුපාතයයි. මූලය හරහා යන V හා I සරල රේඛාවේ අනුක්‍රමණය නියත ප්‍රතිරෝධයයි. අක්ෂ මාරු කළ විට සන්නායකතාව ලැබේ.',
        ],
        'R = V/I • G = 1/R • 1 Ω = 1 V A⁻¹',
      ],
      [
        16,
        ['Resistivity of a wire', 'කම්බියක ප්‍රතිරෝධකතාව'],
        [
          'At fixed temperature a uniform wire has resistance proportional to length and inversely proportional to area. Use the radius, half the measured diameter, for a circular cross section.',
          'නියත උෂ්ණත්වයේ ඒකාකාර කම්බියක ප්‍රතිරෝධය දිගට අනුලෝමවත් වර්ගඵලයට ප්‍රතිලෝමවත් සමානුපාතික වේ. වෘත්තාකාර හරස්කඩකට මැනූ විෂ්කම්භයෙන් අඩක් අරය ලෙස ගන්න.',
        ],
        'R = ρL/A • A = πd²/4 • ρ = Rπd²/(4L)',
      ],
      [
        17,
        ['Resistance and conversion of units', 'ප්‍රතිරෝධය හා ඒකක පරිවර්තනය'],
        [
          'A 40 cm wire has cross-sectional area 4 mm² and resistivity 4 × 10⁻⁵ Ω m. Convert the length to metres and the area to square metres before substitution. The conversion factor for the area is the square of the length conversion factor.',
          'දිග 40 cm වන කම්බියක හරස්කඩ වර්ගඵලය 4 mm² වන අතර ප්‍රතිරෝධකතාව 4 × 10⁻⁵ Ω m වේ. ආදේශ කිරීමට පෙර දිග මීටරවලටත් වර්ගඵලය වර්ග මීටරවලටත් හරවන්න. වර්ගඵලය සඳහා දිග පරිවර්තන සාධකයේ වර්ගය යොදන්න.',
        ],
        'L = 40 × 10⁻² m = 0.40 m • A = 4 × (10⁻³ m)² = 4 × 10⁻⁶ m² • R = (4 × 10⁻⁵ × 0.40)/(4 × 10⁻⁶) = 4 Ω',
      ],
      [
        21,
        ['Stretching and cutting a wire', 'කම්බියක් ඇදීම හා කැපීම'],
        [
          'At constant volume doubling length halves cross-sectional area. If resistivity stays fixed resistance then quadruples. Cutting a uniform wire in two without stretching halves each piece’s resistance.',
          'පරිමාව නියතව දිග දෙගුණ කළ විට හරස්කඩ අඩකින් අඩු වේ. ප්‍රතිරෝධකතාව නියත නම් ප්‍රතිරෝධය සිව්ගුණ වේ. ඇදීමකින් තොරව සමාන කොටස් දෙකකට කැපූ විට එක් කොටසක ප්‍රතිරෝධය මුල් අගයෙන් අඩකි.',
        ],
        'A₁L₁ = A₂L₂ • R₂/R₁ = (L₂/L₁)² • 4 Ω → 16 Ω',
      ],
      [
        25,
        ['Temperature coefficient', 'ප්‍රතිරෝධයේ උෂ්ණත්ව සංගුණකය'],
        [
          'For small temperature intervals approximate metal resistance by a straight line. Divide its slope by resistance at the reference temperature to obtain the coefficient. Many thermistors have a negative coefficient.',
          'කුඩා උෂ්ණත්ව පරාසයක ලෝහ ප්‍රතිරෝධය සරල රේඛාවකින් ආසන්න කරන්න. අනුක්‍රමණය යොමු උෂ්ණත්වයේ ප්‍රතිරෝධයෙන් බෙදා සංගුණකය සොයන්න. බොහෝ තර්මිස්ටරවල එය ඍණය.',
        ],
        'R = R₀[1 + α(T − T₀)] • α = ΔR/(R₀ΔT)',
      ],
      [
        30,
        ['Ohm’s law and non-ohmic devices', 'ඕම් නියමය හා ඕමීය නොවන උපාංග'],
        [
          'Ohm’s law requires unchanged physical conditions. A hot lamp filament has greater resistance than a cold one. A diode passes appreciable current mainly in the forward direction.',
          'ඕම් නියමයට භෞතික තත්ත්ව නියත විය යුතුය. රත් වූ සූත්‍රිකාවක ප්‍රතිරෝධය සිසිල් සූත්‍රිකාවකට වඩා වැඩිය. ඩයෝඩයක සැලකිය යුතු ධාරාවක් ගලන්නේ ප්‍රධාන වශයෙන් පෙර දිශාවටය.',
        ],
        'V = IR • R = 6 V / 0.3 A = 20 Ω',
      ],
      [
        33,
        ['Series resistors', 'ශ්‍රේණිගත ප්‍රතිරෝධක'],
        [
          'One current flows through all components in a single chain. Voltage drops add. The larger resistance has the larger share of the applied voltage.',
          'එක් දාමයක සියලු උපාංග හරහා එකම ධාරාව යයි. විභව බැස්ම එකතු වේ. වැඩි ප්‍රතිරෝධයට වැඩි වෝල්ටීයතා කොටසක් ලැබේ.',
        ],
        'Rₛ = R₁ + R₂ • V₁ = VR₁/(R₁ + R₂) • 4 Ω + 2 Ω = 6 Ω',
      ],
      [
        36,
        ['Parallel branches', 'සමාන්තර ශාඛා'],
        [
          'Branches between the same two nodes share a voltage. Add their currents to obtain total current. Equivalent resistance is smaller than the smallest positive branch resistance.',
          'එකම සන්ධි දෙක අතර ශාඛාවල විභව අන්තරය සමානය. මුළු ධාරාව ශාඛා ධාරා එකතුවයි. සමක ප්‍රතිරෝධය කුඩාම ධන ශාඛා ප්‍රතිරෝධයටත් අඩුය.',
        ],
        '1/Rₚ = 1/R₁ + 1/R₂ • 6 Ω ∥ 3 Ω = 2 Ω • I₁/I₂ = R₂/R₁',
      ],
      [
        40,
        ['Short and open circuits', 'ලුහු හා විවෘත පරිපථ'],
        [
          'Label points joined by ideal wires with the same potential. A bypassed resistor has zero voltage. An open branch has zero current but can have a voltage between its ends. Between A and B one branch contains 4 Ω. In the other branch two parallel 4 Ω resistors sit between two series 1 Ω resistors. Reduce the inner pair before combining the two branches.',
          'පරිපූර්ණ කම්බියකින් යා කළ ලක්ෂ්‍යවලට එකම විභවය ලකුණු කරන්න. ලුහු කළ ප්‍රතිරෝධකයක විභව අන්තරය ශූන්‍යය. විවෘත ශාඛාවක ධාරාව ශූන්‍ය වුවත් අග්‍ර අතර විභව අන්තරයක් තිබිය හැකිය. A හා B අතර එක් ශාඛාවක 4 Ω ප්‍රතිරෝධයක් ඇත. අනෙක් ශාඛාවේ 1 Ω ප්‍රතිරෝධ දෙකක් අතර 4 Ω ප්‍රතිරෝධ දෙකක් සමාන්තරව සම්බන්ධ කර ඇත. ශාඛා දෙකේ සමක ප්‍රතිරෝධය සෙවීමට පෙර මැද යුගලයේ සමක ප්‍රතිරෝධය සොයන්න.',
        ],
        'R ∥ 0 = 0 • R ∥ ∞ = R • 4 Ω ∥ 4 Ω = 2 Ω • R₂ = (1 + 2 + 1) Ω = 4 Ω • Rₐᵦ = 4 Ω ∥ 4 Ω = 2 Ω',
      ],
      [
        45,
        ['Symmetry in resistor networks', 'ප්‍රතිරෝධක ජාලවල සමමිතිය'],
        [
          'Redraw the circuit by nodes. Symmetry that preserves the supply terminals can identify points of equal potential. Removing a resistor between such points leaves the input resistance unchanged.',
          'සන්ධි අනුව පරිපථය නැවත අඳින්න. සැපයුම් අග්‍ර නොවෙනස්ව තබන සමමිතියෙන් සමවිභව ලක්ෂ්‍ය සොයන්න. ඒවා අතර ප්‍රතිරෝධකය ඉවත් කිරීමෙන් ආදාන ප්‍රතිරෝධය වෙනස් නොවේ.',
        ],
        'Vₐ = Vᵦ ⇒ Iₐᵦ = (Vₐ − Vᵦ)/R = 0',
      ],
      [
        48,
        ['Wheatstone bridge', 'වීට්ස්ටන් සේතුව'],
        [
          'Name the upper and lower resistors of the left branch P and Q and those on the right R and S. Equal divider ratios give no current in the connecting galvanometer.',
          'වම් ශාඛාවේ ඉහළ හා පහළ ප්‍රතිරෝධ P හා Q ලෙසත් දකුණේ ඒවා R හා S ලෙසත් ගන්න. බෙදුම් අනුපාත සමාන විට අතරමැදි ගැල්වනෝමීටරයේ ධාරාව ශූන්‍ය වේ.',
        ],
        'P/Q = R/S • PS = QR • S = QR/P',
      ],
      [
        51,
        ['Joule heating and power', 'ජූල් තාපනය හා ක්ෂමතාව'],
        [
          'Electrical energy is voltage times transferred charge. For a resistor use the current form for series components and the voltage form for parallel components.',
          'විද්‍යුත් ශක්තිය වෝල්ටීයතාව හා ගලා ගිය ආරෝපණයේ ගුණිතයයි. ශ්‍රේණිගත ප්‍රතිරෝධක සඳහා ධාරාව සහිත ආකාරයත් සමාන්තර ඒවාට වෝල්ටීයතාව සහිත ආකාරයත් යොදන්න.',
        ],
        'W = VIt = I²Rt • P = VI = I²R = V²/R • 1 kWh = 3.6 × 10⁶ J',
      ],
      [
        55,
        ['Electromotive force and internal resistance', 'විද්‍යුත්ගාමක බලය හා අභ්‍යන්තර ප්‍රතිරෝධය'],
        [
          'The emf is energy supplied per unit charge. A cell delivering current loses part of its emf across its internal resistance. Add internal and load resistances to find current.',
          'විද්‍යුත්ගාමක බලය ඒකක ආරෝපණයකට සපයන ශක්තියයි. ධාරාවක් සපයන කෝෂයක අභ්‍යන්තර ප්‍රතිරෝධය හරහා විභව බැස්මක් ඇති වේ. ධාරාව සෙවීමට අභ්‍යන්තර හා බාහිර ප්‍රතිරෝධ එකතු කරන්න.',
        ],
        'ε = W/Q • I = ε/(R + r) • V = ε − Ir',
      ],
      [
        60,
        ['Solving loaded cell circuits', 'භාරයක් සහිත කෝෂ පරිපථ'],
        [
          'Reduce the external network to a single resistance. Calculate total current including internal resistance. Apply terminal voltage to each external parallel branch. A 21 V cell supplies a 4 Ω resistor in series with a parallel pair of 6 Ω and 3 Ω. Compare with a 20 V cell supplying 6 Ω, 3 Ω and 2 Ω in parallel. Each cell has internal resistance 1 Ω, which must be added to the external resistance.',
          'බාහිර ජාලය එක් ප්‍රතිරෝධයකට සරල කරන්න. අභ්‍යන්තර ප්‍රතිරෝධය ද ඇතුළත්ව මුළු ධාරාව සොයන්න. සමාන්තර බාහිර ශාඛා සඳහා අග්‍ර වෝල්ටීයතාව ගන්න. 21 V කෝෂයකට 6 Ω හා 3 Ω සමාන්තර යුගලයක් සමග 4 Ω ප්‍රතිරෝධයක් ශ්‍රේණිගතව සම්බන්ධ කර ඇත. මෙය 20 V කෝෂයකට 6 Ω, 3 Ω හා 2 Ω ප්‍රතිරෝධ තුනක් සමාන්තරව යෙදූ අවස්ථාව සමග සසඳන්න. දෙකේදීම කෝෂයේ 1 Ω අභ්‍යන්තර ප්‍රතිරෝධය බාහිර ප්‍රතිරෝධයට එකතු කරන්න.',
        ],
        'ε = 6 V, r = 1 Ω, R = 5 Ω ⇒ I = 1 A, V = 5 V • R₁ = 4 Ω + (6 Ω ∥ 3 Ω) = 6 Ω ⇒ I₁ = 21/(6 + 1) = 3 A • R₂ = (1/6 + 1/3 + 1/2)⁻¹ Ω = 1 Ω ⇒ I₂ = 20/(1 + 1) = 10 A',
      ],
      [
        65,
        ['Potential around a loop', 'පුඩුවක් වටා විභවය'],
        [
          'Start at a chosen zero potential. Crossing a source from negative to positive gives a rise. Moving with current through a resistor gives a drop. Return to the initial value after a complete loop. For a 10 V rechargeable cell with 1 Ω internal resistance carrying 2 A, the internal voltage drop is 2 V. Subtract it from the emf when the cell delivers current. Add it when current enters the positive terminal during charging.',
          'තෝරාගත් ශූන්‍ය විභවයෙන් අරඹන්න. ප්‍රභවයේ ඍණ සිට ධන අග්‍රයට විභවය වැඩි වේ. ප්‍රතිරෝධකයේ ධාරා දිශාවට විභවය අඩු වේ. සම්පූර්ණ වටයකට පසු මුල් විභවය ලැබේ. විද්‍යුත්ගාමක බලය 10 V හා අභ්‍යන්තර ප්‍රතිරෝධය 1 Ω වූ නැවත ආරෝපණය කළ හැකි කෝෂයක 2 A ධාරාවක් ගලන විට අභ්‍යන්තර විභව බැස්ම 2 V වේ. කෝෂයෙන් ධාරාව සැපයෙන විට එය විද්‍යුත්ගාමක බලයෙන් අඩු කරන්න. ආරෝපණයේදී ධාරාව ධන අග්‍රයෙන් ඇතුළු වන නිසා එය එකතු කරන්න.',
        ],
        'Vᵦ = Vₐ + ε − IR • ΣΔV = 0 • V = ε − Ir = 10 − 2 × 1 = 8 V • V = ε + Ir = 10 + 2 × 1 = 12 V',
      ],
      [
        68,
        ['Opposing sources and charging', 'ප්‍රතිවිරුද්ධ ප්‍රභව හා ආරෝපණය'],
        [
          'Add aiding emfs and subtract opposing emfs. All series internal resistances add. For a cell being charged, current enters its positive terminal and terminal voltage exceeds emf.',
          'සහායක විද්‍යුත්ගාමක බල එක් කර ප්‍රතිවිරුද්ධ ඒවා අඩු කරන්න. සියලු ශ්‍රේණිගත අභ්‍යන්තර ප්‍රතිරෝධ එක් වේ. ආරෝපණයේදී ධාරාව ධන අග්‍රයෙන් ඇතුළු වන අතර අග්‍ර වෝල්ටීයතාව විද්‍යුත්ගාමක බලයට වැඩිය.',
        ],
        'I = (ε₁ − ε₂)/(R + r₁ + r₂) • V₂ = ε₂ + Ir₂',
      ],
      [
        70,
        ['Potential across a break in a circuit', 'විවෘත පරිපථයක බිඳුම දෙපස විභව'],
        [
          'The path from D to A contains a 5 V cell positive at A. A 4 Ω resistor connects A to B. A 10 V cell positive at B connects B to C. Leave the gap between C and D open and ground D. No current flows, so the internal resistances and the 4 Ω resistor have zero voltage drop. Work from the grounded end to find the potential on either side of the gap.',
          'D සිට A දක්වා මාර්ගයේ 5 V කෝෂයක ධන අග්‍රය A හි ඇත. A හා B අතර 4 Ω ප්‍රතිරෝධයක් ඇත. B හා C අතර 10 V කෝෂයේ ධන අග්‍රය B හි ඇත. C හා D අතර සම්බන්ධය විවෘතව තබා D භූගත කරන්න. ධාරාවක් නොගලන නිසා අභ්‍යන්තර ප්‍රතිරෝධ හා 4 Ω ප්‍රතිරෝධය හරහා විභව බැස්ම ශූන්‍යය. භූගත අග්‍රයේ සිට බිඳුම දෙපස විභව සොයන්න.',
        ],
        'I = 0 ⇒ IR = 0 • Vᴅ = 0 V • Vᴀ = Vʙ = 5 V • Vʙ − Vᴄ = 10 V ⇒ Vᴄ = −5 V • Vᴄ − Vᴅ = −5 V',
      ],
      [
        71,
        ['Node voltages in a triangular network', 'ත්‍රිකෝණාකාර පරිපථයක සන්ධි විභව'],
        [
          'The source between A and C has emf 24 V and internal resistance 1 Ω. Ground A. From C to B a 3 Ω resistor is in parallel with a series path of 4 Ω and 2 Ω. From B to A there is a single 5 Ω resistor. Find the total current, then the potentials at B and C. The 6 V difference between C and B drives 2 A and 1 A in the two paths.',
          'A හා C අතර කෝෂයේ විද්‍යුත්ගාමක බලය 24 V හා අභ්‍යන්තර ප්‍රතිරෝධය 1 Ω වේ. A භූගත කරන්න. C සිට B දක්වා 3 Ω ප්‍රතිරෝධයකට සමාන්තරව 4 Ω හා 2 Ω ශ්‍රේණිගත යුගලයක් ඇත. B සිට A දක්වා ඇත්තේ 5 Ω ප්‍රතිරෝධයකි. මුළු ධාරාව සොයා B හා C හි විභව සොයන්න. C හා B අතර 6 V විභව අන්තරය නිසා මාර්ග දෙකේ 2 A හා 1 A ගලා යයි.',
        ],
        'Rᴄʙ = 3 Ω ∥ 6 Ω = 2 Ω • I = 24/(1 + 2 + 5) = 3 A • Vʙ = 3 × 5 = 15 V • Vᴄ = 24 − 3 × 1 = 21 V • 6/3 + 6/6 = 3 A',
      ],
      [
        77,
        ['Dividers and repeated networks', 'විභව බෙදුම් හා පුනරාවර්තී ජාල'],
        [
          'A load across the lower resistor changes the divider ratio. For a ladder network reduce the last rung first and repeat towards the input.',
          'පහළ ප්‍රතිරෝධකයට සමාන්තර භාරයක් යෙදූ විට බෙදුම් අනුපාතය වෙනස් වේ. ඉණිමං ජාලයක අවසාන පියවර මුලින් සරල කර ආදානය දෙසට නැවත කරන්න.',
        ],
        'R′ = R₂Rᴸ/(R₂ + Rᴸ) • Vₒ = VᵢR′/(R₁ + R′)',
      ],
      [
        81,
        ['Combinations of identical cells', 'සමාන කෝෂ සංයෝජන'],
        [
          'Series cells add emf and internal resistance. In parallel, identical cells keep the same emf and share the current. Use the number of cells in each row and the number of rows separately.',
          'ශ්‍රේණිගත කෝෂවල විද්‍යුත්ගාමක බල හා අභ්‍යන්තර ප්‍රතිරෝධ එකතු වේ. සමාන්තර සමාන කෝෂවල විද්‍යුත්ගාමක බලය නොවෙනස්ව ධාරාව බෙදේ. පේළියක කෝෂ ගණන හා පේළි ගණන වෙන වෙනම ගන්න.',
        ],
        'n × m ⇒ εₑ = nε • rₑ = nr/m • I = nε/(R + nr/m)',
      ],
      [
        84,
        ['Kirchhoff’s junction and loop laws', 'කර්චොෆ්ගේ සන්ධි හා පුඩු නියම'],
        [
          'Charge conservation gives equal total current into and out of a junction. Energy conservation makes the algebraic sum of potential changes around a closed loop zero.',
          'ආරෝපණ සංස්ථිතියෙන් සන්ධියට එන හා පිටවන මුළු ධාරා සමාන වේ. ශක්ති සංස්ථිතියෙන් සංවෘත පුඩුවක විභව වෙනස්වීම්වල වීජීය එකතුව ශූන්‍ය වේ.',
        ],
        'I₁ = I₂ + I₃ • Σε − ΣIR = 0',
      ],
      [
        88,
        ['Simultaneous loop equations', 'සමගාමී පුඩු සමීකරණ'],
        [
          'Assign two clockwise mesh currents. For a shared resistor the currents run oppositely, so use their difference. A negative solution indicates that the actual current is opposite to the assumed arrow.',
          'දක්ෂිණාවර්ත පුඩු ධාරා දෙකක් ගන්න. පොදු ප්‍රතිරෝධකයේ ධාරා විරුද්ධ දිශාවලට යන නිසා වෙනස භාවිත කරන්න. ඍණ පිළිතුරක් ලැබේ නම් සැබෑ ධාරාව උපකල්පිත ඊතලයට විරුද්ධය.',
        ],
        'ε₁ = R₁I₁ + R₃(I₁ − I₂) • ε₂ = R₂I₂ + R₃(I₂ − I₁)',
      ],
      [
        90,
        ['Solving a three-cell circuit', 'කෝෂ තුනක පරිපථයක් විසඳීම'],
        [
          'A 6 V cell supplies two branches. The right branch has an opposing 3 V cell and a 2 Ω resistor. The left branch has an aiding 2 V cell and a 4 Ω resistor. Each cell has internal resistance 1 Ω. Let I be the central current and I₁ the right branch current. Multiply the first loop equation by 5 and the second by 3, then add to eliminate I₁. Check the split at the junction before calculating power in the 4 Ω resistor.',
          '6 V කෝෂයක් ශාඛා දෙකකට ධාරාව සපයයි. දකුණු ශාඛාවේ ප්‍රතිවිරුද්ධව යෙදූ 3 V කෝෂයක් හා 2 Ω ප්‍රතිරෝධයක් ඇත. වම් ශාඛාවේ සහායක 2 V කෝෂයක් හා 4 Ω ප්‍රතිරෝධයක් ඇත. එක් එක් කෝෂයේ අභ්‍යන්තර ප්‍රතිරෝධය 1 Ω වේ. මැද ධාරාව I ද දකුණු ශාඛාවේ ධාරාව I₁ ද ලෙස ගන්න. I₁ ඉවත් කිරීමට පළමු පුඩු සමීකරණය 5 න් හා දෙවැන්න 3 න් ගුණ කර එකතු කරන්න. 4 Ω ප්‍රතිරෝධයේ ක්ෂමතාව සෙවීමට පෙර සන්ධියේ ධාරා බෙදීම පරීක්ෂා කරන්න.',
        ],
        '6 − 3 = I + 3I₁ • 6 + 2 = I + 5(I − I₁) • 15 + 24 = 23I ⇒ I = 39/23 A • I₁ = 10/23 A • I − I₁ = 29/23 A • P = 4(29/23)² ≈ 6.36 W',
      ],
      [
        97,
        ['Meter resistance and loading', 'මීටර ප්‍රතිරෝධය හා එහි බලපෑම'],
        [
          'Connect a low-resistance ammeter in series and a high-resistance voltmeter in parallel. To estimate the change caused by each meter, calculate the current or voltage before and after connection.',
          'අඩු ප්‍රතිරෝධී ඇමීටරය ශ්‍රේණිගතවද ඉහළ ප්‍රතිරෝධී වෝල්ට්මීටරය සමාන්තරවද සවි කරන්න. මීටරයක බලපෑම සොයන්නට එය සවි කිරීමට පෙර හා පසු ධාරාව හෝ විභව අන්තරය ගණනය කරන්න.',
        ],
        'I′ = ε/(R + r + Rₐ) • R′ = RRᵥ/(R + Rᵥ) • V′ = εR′/(R′ + r)',
      ],
      [
        101,
        ['Meter readings in cell circuits', 'කෝෂ සහිත පරිපථවල මීටර පාඨාංක'],
        [
          'Find the closed path through the ideal ammeter. Use the loop current to find the potential of each voltmeter terminal. A charging cell has terminal voltage above its emf. A discharging cell has terminal voltage below its emf.',
          'පරිපූර්ණ ඇමීටරය හරහා සංවෘත මාර්ගය සොයන්න. පුඩු ධාරාවෙන් වෝල්ට්මීටරයේ අග්‍ර දෙකේ විභව සොයන්න. ආරෝපණයේදී කෝෂයක අග්‍ර විභව අන්තරය විද්‍යුත්ගාමක බලයට වඩා වැඩිය. විසර්ජනයේදී එය අඩුය.',
        ],
        'V = ε + Ir • V = ε − Ir • P = εI − I²r',
      ],
      [
        103,
        ['Maximum power transfer', 'උපරිම ක්ෂමතා සම්ප්‍රේෂණය'],
        [
          'For a fixed source the load receives maximum power when load resistance equals internal resistance. Then equal power is dissipated internally and externally and efficiency is half.',
          'නියත ප්‍රභවයක භාරයට උපරිම ක්ෂමතාව ලැබෙන්නේ භාර ප්‍රතිරෝධය අභ්‍යන්තර ප්‍රතිරෝධයට සමාන විටය. එවිට ඇතුළත හා පිටත සමාන ක්ෂමතා වැය වී කාර්යක්ෂමතාව අඩක් වේ.',
        ],
        'P = ε²R/(R + r)² • R = r ⇒ Pₘₐₓ = ε²/(4r) • η = R/(R + r)',
      ],
      [
        107,
        ['Testing a bridge for balance', 'සේතුවේ තුලනය පරීක්ෂා කිරීම'],
        [
          'Temporarily leave out the cross branch. Calculate both midpoint voltages. Restore the branch without changing the currents only if the two potentials agree. Otherwise apply the junction and loop laws.',
          'හරස් ශාඛාව තාවකාලිකව ඉවත් කර මැද ලක්ෂ්‍ය දෙකේ විභව සොයන්න. විභව සමාන නම් පමණක් ධාරා වෙනස් නොකර ශාඛාව නැවත යෙදිය හැකිය. නැතහොත් සන්ධි හා පුඩු නියම යොදන්න.',
        ],
        'V₁ = VQ/(P + Q) • V₂ = VS/(R + S) • V₁ = V₂ ⇒ PS = QR',
      ],
      [
        113,
        ['Extending ammeter range', 'ඇමීටර පරාසය වැඩි කිරීම'],
        [
          'Place a low shunt resistance in parallel with a galvanometer. At full scale the coil carries its rated current and the rest flows through the shunt. Equate their potential differences.',
          'ගැල්වනෝමීටරයට සමාන්තරව අඩු ප්‍රතිරෝධී ෂන්ටයක් යොදන්න. පූර්ණ පරිමාණයේදී දඟරයේ නියමිත ධාරාවත් ඉතිරිය ෂන්ටය හරහාත් යයි. විභව අන්තර සමාන කරන්න.',
        ],
        'IɡG = (I − Iɡ)S • S = IɡG/(I − Iɡ)',
      ],
      [
        117,
        ['Extending voltmeter range', 'වෝල්ට්මීටර පරාසය වැඩි කිරීම'],
        [
          'Connect a multiplier resistance in series. A 10 Ω coil with 90 Ω in series takes one tenth of the applied voltage. For a 50 V reading the two drops are 5 V and 45 V.',
          'පරාසය වැඩි කිරීමට ශ්‍රේණිගත ප්‍රතිරෝධයක් යොදන්න. 90 Ω සමග ශ්‍රේණිගත 10 Ω දඟරයට සැපයුම් වෝල්ටීයතාවෙන් දහයෙන් එකක් ලැබේ. 50 V පාඨාංකයට විභව බැස්ම 5 V හා 45 V වේ.',
        ],
        'R = V/Iɡ − G • Vɡ = 50 × 10/100 = 5 V • Vᵣ = 45 V',
      ],
    ],
  },
  {
    id: 'electronics',
    grade: 13,
    title: ['Electronics', 'ඉලෙක්ට්‍රොනික විද්‍යාව'],
    notes: [
      [
        4,
        ['Intrinsic semiconductors', 'නිසඟ අර්ධ සන්නායක'],
        [
          'Silicon atoms share valence electrons in covalent bonds. Thermal energy can free an electron and leave a mobile hole. In a pure semiconductor the two carrier concentrations are equal.',
          'සිලිකන් පරමාණු සහසංයුජ බන්ධනවල සංයුජතා ඉලෙක්ට්‍රෝන හවුලේ තබා ගනී. තාප ශක්තියෙන් ඉලෙක්ට්‍රෝනයක් නිදහස් වී සිදුරක් ඇති වේ. පිරිසිදු අර්ධ සන්නායකයක වාහක සාන්ද්‍රණ දෙක සමානය.',
        ],
        'n = p = nᵢ',
      ],
      [
        6,
        ['Doping and majority carriers', 'මාත්‍රණය හා බහුතර වාහක'],
        [
          'A pentavalent donor supplies an extra electron in n-type silicon. A trivalent acceptor creates a hole in p-type silicon. The material as a whole remains neutral.',
          'පංචසංයුජ දායකයකින් n වර්ගයේ සිලිකන්වලට අමතර ඉලෙක්ට්‍රෝනයක් ලැබේ. ත්‍රිසංයුජ ප්‍රතිග්‍රාහකයකින් p වර්ගයේ සිදුරක් ලැබේ. මුළු ද්‍රව්‍යය විද්‍යුත් වශයෙන් උදාසීනය.',
        ],
        'n-type → n > p • p-type → p > n',
      ],
      [
        9,
        ['The p–n junction', 'p–n සන්ධිය'],
        [
          'Carriers diffuse across the junction and recombine. Fixed ions left behind form a depletion layer. Its electric field opposes further diffusion until drift and diffusion currents balance.',
          'වාහක සන්ධිය හරහා විසරණය වී යළි සංයෝජනය වේ. ඉතිරි ස්ථිර අයන හායන ස්තරය සාදයි. එහි ක්ෂේත්‍රය තවත් විසරණයට විරුද්ධ වී ප්ලාවිත හා විසරණ ධාරා සමතුලිත වේ.',
        ],
        'I(drift) + I(diffusion) = 0',
      ],
      [
        12,
        ['Bias and diode characteristic', 'නැඹුරු කිරීම හා ඩයෝඩ ලාක්ෂණිකය'],
        [
          'Forward bias makes the p side more positive and narrows the depletion layer. Reverse bias widens it. A silicon diode is often modelled by a 0.7 V forward drop when conducting.',
          'පෙර නැඹුරුවේදී p පැත්ත වඩා ධන වී හායන ස්තරය සිහින් වේ. පසු නැඹුරුවේදී එය පළල් වේ. සන්නයනය කරන සිලිකන් ඩයෝඩයක පෙර විභව බැස්ම ආසන්නව 0.7 V ලෙස ගත හැකිය.',
        ],
        'Vᴅ ≈ 0.7 V • I = (Vₛ − Vᴅ)/R',
      ],
      [
        15,
        ['Diode circuit models', 'ඩයෝඩ පරිපථ ආකෘති'],
        [
          'Assume each ideal diode is conducting or blocking. Replace conducting diodes with a short and blocking diodes with an open circuit. Check that each voltage and current agrees with the assumption.',
          'පරිපූර්ණ ඩයෝඩයක් සන්නයනය කරන බව හෝ අවහිර කරන බව ගන්න. සන්නයනයට ලුහු පරිපථයක් ද අවහිරයට විවෘත පරිපථයක් ද යොදන්න. ධාරා හා විභව උපකල්පනයට ගැළපේදැයි බලන්න.',
        ],
        '5 V, 1 kΩ, Vᴅ = 0.7 V ⇒ I = 4.3 mA',
      ],
      [
        18,
        ['Half-wave and bridge rectification', 'අර්ධ තරංග හා සේතු ඍජුකරණය'],
        [
          'A single diode passes one half-cycle. In a bridge two diodes conduct on each half-cycle, keeping load current in one direction. The output pulse frequency doubles.',
          'එක් ඩයෝඩයක් එක් අර්ධ චක්‍රයක් යවයි. සේතුවක සෑම අර්ධ චක්‍රයකම ඩයෝඩ දෙකක් සන්නයනය කර භාර ධාරාව එකම දිශාවට යවයි. ප්‍රතිදාන ස්පන්ද සංඛ්‍යාතය දෙගුණ වේ.',
        ],
        'f = 50 Hz ⇒ f(bridge) = 100 Hz • Vₚ ≈ √2 Vᵣₘₛ − 2Vᴅ',
      ],
      [
        21,
        ['Smoothing and ripple', 'සුමටනය හා රැලි වෝල්ටීයතාව'],
        [
          'A capacitor across the load charges near a peak and discharges through the load between peaks. Larger capacitance or smaller load current reduces ripple. Use the time between rectified peaks.',
          'භාරයට සමාන්තර ධාරිත්‍රකය මුදුන අසල ආරෝපණය වී මුදුන් අතර භාරය හරහා විසර්ජනය වේ. ධාරිතාව වැඩි කළ හෝ භාර ධාරාව අඩු කළ විට රැලි අඩු වේ. ඍජුකෘත මුදුන් අතර කාලය ගන්න.',
        ],
        'ΔV ≈ IᴸΔt/C • Δt = 1/(2f) (bridge)',
      ],
      [
        24,
        ['Zener regulation', 'සෙනර් වෝල්ටීයතා නියාමනය'],
        [
          'In reverse breakdown the Zener maintains an approximately constant voltage across a parallel load. A series resistor limits the total current. Subtract load current to find Zener current.',
          'පසු බිඳවැටීමේදී සෙනර් ඩයෝඩය සමාන්තර භාරයට ආසන්නව නියත වෝල්ටීයතාවක් දෙයි. ශ්‍රේණිගත ප්‍රතිරෝධකය මුළු ධාරාව සීමා කරයි. භාර ධාරාව අඩු කර සෙනර් ධාරාව සොයන්න.',
        ],
        'Iₛ = (Vₛ − V𝓏)/Rₛ • Iᴸ = V𝓏/Rᴸ • I𝓏 = Iₛ − Iᴸ',
      ],
      [
        25,
        ['Power rating of a Zener diode', 'සෙනර් ඩයෝඩයක ක්ෂමතා සීමාව'],
        [
          'A reverse-biased Zener diode maintains 12 V while carrying 60 mA. Convert the current to amperes and multiply by the voltage. A 0.5 W device would be overloaded. Choose a rating above the maximum expected dissipation, allowing for temperature.',
          'පසු නැඹුරු කළ සෙනර් ඩයෝඩයක 60 mA ධාරාවක් ගලන විට එය හරහා විභව අන්තරය 12 V ලෙස පවතී. ධාරාව ඇම්පියරවලට හරවා වෝල්ටීයතාවෙන් ගුණ කරන්න. මෙහිදී 0.5 W ඩයෝඩයක ක්ෂමතා සීමාව ඉක්මවයි. උෂ්ණත්වය ද සලකා උපරිම අපේක්ෂිත ක්ෂමතා හානිය ඉක්මවන අගයක් තෝරන්න.',
        ],
        'I = 60 × 10⁻³ A • P = VI = 12 × 0.060 = 0.72 W',
      ],
      [
        26,
        ['Limits of a regulator', 'නියාමකයක සීමා'],
        [
          'Check the minimum Zener current at the largest load current. The no-load case gives maximum Zener dissipation. A forward diode in series with a reverse Zener adds its voltage drop.',
          'වැඩිම භාර ධාරාවේදී සෙනර් ධාරාවේ අවම අගය පරීක්ෂා කරන්න. භාරයක් නැති විට සෙනර් ක්ෂමතා හානිය උපරිමය. පසු නැඹුරු සෙනර් සමග ශ්‍රේණිගත පෙර නැඹුරු ඩයෝඩයේ විභව බැස්ම එක් වේ.',
        ],
        'P𝓏 = V𝓏I𝓏 • 5.0 V + 0.7 V = 5.7 V',
      ],
      [
        28,
        ['Forward and reverse diode currents', 'ඩයෝඩයක පෙර හා පසු නැඹුරු ධාරා'],
        [
          'Connect a diode in series with a 100 Ω resistor and a 12 V supply. An ideal conducting diode leaves all 12 V across the resistor. For a forward-biased silicon diode allow a 0.7 V drop before calculating the current. In reverse bias below breakdown, neglect leakage. The full supply voltage then appears across the diode.',
          '12 V සැපයුමකට ඩයෝඩයක් හා 100 Ω ප්‍රතිරෝධයක් ශ්‍රේණිගතව යොදන්න. පරිපූර්ණ ඩයෝඩයක් සන්නයනය කරන විට 12 V ම ප්‍රතිරෝධය හරහා පවතී. පෙර නැඹුරු සිලිකන් ඩයෝඩයක් සඳහා ධාරාව සෙවීමට පෙර 0.7 V විභව බැස්ම අඩු කරන්න. බිඳවැටීමට පෙර පසු නැඹුරුවේදී කාන්දු ධාරාව නොසලකා හැරිය විට මුළු සැපයුම් වෝල්ටීයතාවම ඩයෝඩය හරහා පවතී.',
        ],
        'I = 12/100 = 120 mA • I = (12 − 0.7)/100 = 113 mA • I ≈ 0 ⇒ Vᵣ ≈ 0, Vᴅ ≈ −12 V',
      ],
      [
        32,
        ['Bipolar junction transistor', 'ද්විධ්‍රැව සන්ධි ට්‍රාන්සිස්ටරය'],
        [
          'Identify emitter, thin base and collector. The emitter arrow shows conventional current. In forward active operation the base–emitter junction is forward biased and the collector–base junction reverse biased.',
          'විමෝචකය, සිහින් පාදම හා සංග්‍රාහකය හඳුනාගන්න. විමෝචක ඊතලය සම්මත ධාරාව දක්වයි. සක්‍රිය ක්‍රියාවේදී පාදම විමෝචක සන්ධිය පෙරටත් සංග්‍රාහක පාදම සන්ධිය පසුපසටත් නැඹුරු වේ.',
        ],
        'Iᴇ = Iʙ + Iᴄ • NPN → Vᴄ > Vʙ > Vᴇ',
      ],
      [
        35,
        ['Current gain', 'ධාරා ලාභය'],
        [
          'A small base current controls a larger collector current in the active region. Use the emitter current sum to convert between common-base and common-emitter current gains.',
          'සක්‍රිය කලාපයේ කුඩා පාදම ධාරාවක් විශාල සංග්‍රාහක ධාරාවක් පාලනය කරයි. පොදු පාදම හා පොදු විමෝචක ධාරා ලාභ අතර මාරු වීමට විමෝචක ධාරා එකතුව භාවිත කරන්න.',
        ],
        'α = Iᴄ/Iᴇ • β = Iᴄ/Iʙ = α/(1 − α)',
      ],
      [
        39,
        ['Output curves and load line', 'ප්‍රතිදාන වක්‍ර හා භාර රේඛාව'],
        [
          'For a grounded emitter draw the load line between cutoff and the ideal saturation intercept. Its intersection with the chosen base-current curve is the operating point.',
          'භූගත විමෝචකයක් සඳහා කපාහැරීම හා පරිපූර්ණ සංතෘප්ත අන්තඃඛණ්ඩය අතර භාර රේඛාව අඳින්න. අදාළ පාදම ධාරා වක්‍රය සමග ඡේදනය ක්‍රියාකාරී ලක්ෂ්‍යයයි.',
        ],
        'Vᴄᴇ = Vᴄᴄ − IᴄRᴄ • (Vᴄᴄ, 0), (0, Vᴄᴄ/Rᴄ)',
      ],
      [
        43,
        ['Bias and common-emitter amplification', 'නැඹුරුව හා පොදු විමෝචක වර්ධනය'],
        [
          'Increasing base current increases the collector resistor drop and lowers collector voltage. Choose a quiescent voltage near the middle of the useful range to allow both signal swings.',
          'පාදම ධාරාව වැඩි වූ විට සංග්‍රාහක ප්‍රතිරෝධයේ විභව බැස්ම වැඩි වී සංග්‍රාහක විභවය අඩු වේ. සංඥාව දෙපසටම වෙනස් වීමට ප්‍රයෝජනවත් පරාසයේ මැද ආසන්න නිශ්චල විභවයක් තෝරන්න.',
        ],
        'ΔVₒ = −RᴄΔIᴄ • Aᵥ = ΔVₒ/ΔVᵢ',
      ],
      [
        44,
        ['Choosing resistors for transistor bias', 'ට්‍රාන්සිස්ටරය නැඹුරු කිරීමට ප්‍රතිරෝධ තේරීම'],
        [
          'For an NPN transistor on a 12 V supply, set the emitter at 1 V and collector at 6 V. A 0.7 V base–emitter drop puts the base at 1.7 V. With a 1 μA base current and gain of 100, calculate the collector and emitter resistors. For a first estimate of the base divider take 20 μA through both resistors, ignoring the small base current drawn from their junction.',
          '12 V සැපයුමක් සහිත NPN ට්‍රාන්සිස්ටරයක විමෝචක විභවය 1 V හා සංග්‍රාහක විභවය 6 V ලෙස තබන්න. පාදම හා විමෝචකය අතර විභව බැස්ම 0.7 V නම් පාදමේ විභවය 1.7 V වේ. පාදම් ධාරාව 1 μA හා ධාරා ලාභය 100 විට සංග්‍රාහක හා විමෝචක ප්‍රතිරෝධ සොයන්න. මූලික ඇස්තමේන්තුවට පාදමට ගන්නා කුඩා ධාරාව නොසලකා විභව බෙදුමේ ප්‍රතිරෝධ දෙකෙන්ම 20 μA ගලන බව ගන්න.',
        ],
        'Iᴄ = βIʙ = 100 μA • Iᴇ = Iᴄ + Iʙ = 101 μA • Rᴄ = (12 − 6) V / 100 μA = 60 kΩ • Rᴇ = 1 V / 101 μA ≈ 9.9 kΩ • R₁ ≈ (12 − 1.7) V / 20 μA = 515 kΩ • R₂ ≈ 1.7 V / 20 μA = 85 kΩ',
      ],
      [
        47,
        ['Push-pull amplification', 'පුෂ් පුල් වර්ධනය'],
        [
          'Complementary transistors can supply opposite half-cycles. In class B each conducts for about half a cycle. A small bias reduces crossover distortion near zero.',
          'අනුපූරක ට්‍රාන්සිස්ටර දෙකකට ප්‍රතිවිරුද්ධ අර්ධ චක්‍ර සැපයිය හැකිය. B පන්තියේ එක් එකක් වටයෙන් අඩක් පමණ සන්නයනය කරයි. සුළු නැඹුරුවකින් ශූන්‍යය අසල විකෘතිය අඩු කරයි.',
        ],
        '360°/2 = 180°',
      ],
      [
        50,
        ['Transistor switch', 'ට්‍රාන්සිස්ටර ස්විචය'],
        [
          'A common-emitter switch gives high collector voltage at cutoff and low voltage at saturation. A base resistor limits current. The load limits the saturated collector current.',
          'පොදු විමෝචක ස්විචයක කපාහැරීමේදී සංග්‍රාහක විභවය ඉහළය. සංතෘප්තියේදී පහළය. පාදම ප්‍රතිරෝධකය පාදම ධාරාවත් භාරය සංතෘප්ත සංග්‍රාහක ධාරාවත් සීමා කරයි.',
        ],
        'Iʙ ≈ (Vᵢ − 0.7 V)/Rʙ • Iᴄ ≈ (Vᴄᴄ − Vᴄᴇ(sat))/Rᴄ',
      ],
      [
        53,
        ['Operational amplifier as comparator', 'සංසන්දකයක් ලෙස කාරකාත්මක වර්ධකය'],
        [
          'An op-amp amplifies the difference between its inputs. Without feedback a small difference can drive it to saturation. Compare the signal with a reference to determine the switching instant.',
          'කාරකාත්මක වර්ධකය ආදාන අතර වෙනස වර්ධනය කරයි. ප්‍රතිපෝෂණය නැති විට කුඩා වෙනසකින්ද සංතෘප්ත විය හැකිය. මාරුවන මොහොත සෙවීමට සංඥාව යොමු විභවය සමග සසඳන්න.',
        ],
        'Vₒ = A(V₊ − V₋) • V₊ > V₋ ⇒ Vₒ ≈ +Vₛₐₜ',
      ],
      [
        56,
        ['Inverting and non-inverting amplifiers', 'ප්‍රතිලෝම හා ප්‍රතිලෝම නොවන වර්ධක'],
        [
          'With negative feedback in the linear range, ideal input currents are zero and input voltages are equal. For an inverting stage with the positive input grounded the negative input is a virtual earth.',
          'රේඛීය පරාසයේ ඍණ ප්‍රතිපෝෂණය ඇති පරිපූර්ණ වර්ධකයක ආදාන ධාරා ශූන්‍ය හා ආදාන විභව සමානය. ප්‍රතිලෝම වර්ධකයේ ධන ආදානය භූගත කළ විට ඍණ ආදානය අතාත්වික භූමියකි.',
        ],
        'A(inv) = −R₂/R₁ • A(non-inv) = 1 + R₂/R₁',
      ],
      [
        59,
        ['Analogue and digital signals', 'ප්‍රතිසම හා අංකිත සංඥා'],
        [
          'An analogue signal varies continuously. Digital circuits assign voltage ranges to logical zero and one. List every input combination when constructing a truth table.',
          'ප්‍රතිසම සංඥාවක් අඛණ්ඩව වෙනස් වේ. අංකිත පරිපථවල තාර්කික ශූන්‍යය හා එක සඳහා වෝල්ටීයතා පරාස නියම කෙරේ. සත්‍යතා වගුවකට සියලු ආදාන සංයෝජන ලියන්න.',
        ],
        'n = 3 ⇒ 2³ = 8',
      ],
      [
        62,
        ['Logic gates and truth tables', 'තාර්කික ද්වාර හා සත්‍යතා වගු'],
        [
          'AND requires both inputs high. OR requires at least one. NOT reverses the input. NAND and NOR invert AND and OR. XOR gives one when its two inputs differ.',
          'AND සඳහා ආදාන දෙකම එක විය යුතුය. OR සඳහා එකක්වත් ප්‍රමාණවත්ය. NOT ආදානය පෙරළයි. NAND හා NOR පිළිවෙළින් AND හා OR ප්‍රතිඵල පෙරළයි. XOR හි ආදාන වෙනස් විට ප්‍රතිදානය එකයි.',
        ],
        'AB = 00, 01, 10, 11 • AND = 0001 • OR = 0111 • XOR = 0110 • NAND = 1110 • NOR = 1000',
      ],
      [
        65,
        ['Boolean simplification', 'බූලීය ප්‍රකාශ සරල කිරීම'],
        [
          'Write a product term for each row with output one, complementing inputs that are zero. OR these products together. Terms differing in only one input can be combined to eliminate it.',
          'ප්‍රතිදානය එක වන පේළියකට ගුණිත පදයක් ලියා ශූන්‍ය ආදානවල අනුපූරක ගන්න. පද OR මගින් එක් කරන්න. එක් ආදානයකින් පමණක් වෙනස් පද එක් කර එම ආදානය ඉවත් කළ හැකිය.',
        ],
        'AB + A¬B = A • ¬(AB) = ¬A + ¬B • ABC + A¬BC + ¬ABC + ¬A¬BC = C',
      ],
      [
        68,
        ['Bias and divider exercises', 'නැඹුරු හා විභව බෙදුම් අභ්‍යාස'],
        [
          'Estimate the base voltage from an unloaded divider when its current greatly exceeds base current. Subtract the base–emitter drop and use the emitter resistor to estimate emitter current.',
          'බෙදුම් ධාරාව පාදම ධාරාවට වඩා බොහෝ වැඩි විට භාර රහිත බෙදුමෙන් පාදම විභවය ගන්න. පාදම විමෝචක විභව බැස්ම අඩු කර විමෝචක ප්‍රතිරෝධයෙන් ධාරාව සොයන්න.',
        ],
        'Vʙ ≈ VᴄᴄR₂/(R₁ + R₂) • Iᴇ ≈ (Vʙ − 0.7 V)/Rᴇ',
      ],
      [
        72,
        ['Gain and clipping exercises', 'ලාභය හා සංඥා කප්පාදුව'],
        [
          'Calculate the linear gain and multiply the input peaks by it. Limit the result to the available output swing. A negative gain reverses the waveform.',
          'රේඛීය ලාභය සොයා ආදාන මුදුන් එයින් ගුණ කරන්න. ප්‍රතිඵලය ලබාගත හැකි ප්‍රතිදාන පරාසයට සීමා කරන්න. ඍණ ලාභයක් තරංගය පෙරළයි.',
        ],
        'R₂ = 100 kΩ, R₁ = 10 kΩ ⇒ A(inv) = −10 • 0.2 V → −2 V',
      ],
      [
        77,
        ['Tracing rectifier waveforms', 'ඍජුකාරක තරංග ඇඳීම'],
        [
          'Mark the positive end of the transformer secondary separately for each half-cycle. Trace conducting diodes, subtract their drops and mark the load polarity. Check the direction again for the second half.',
          'එක් එක් අර්ධ චක්‍රයට පරිණාමකයේ ද්විතීයික දඟරයේ ධන අග ලකුණු කරන්න. සන්නයනය වන ඩයෝඩවල විභව බැස්ම අඩු කර භාර ධ්‍රැවීයතාව ලකුණු කරන්න. දෙවන අර්ධයට දිශාව නැවත බලන්න.',
        ],
        '12√2 − 2(0.7) ≈ 15.6 V',
      ],
      [
        80,
        ['NAND-only circuits', 'NAND ද්වාර පමණක් ඇති පරිපථ'],
        [
          'Joining both NAND inputs makes an inverter. Invert the output of a NAND for AND, or invert each input before the NAND for OR. Verify all four rows.',
          'NAND ආදාන දෙක යා කළ විට NOT ලැබේ. NAND ප්‍රතිදානය පෙරළා AND ද එක් එක් ආදානය පෙරළා NAND වෙත දී OR ද ලබාගන්න. පේළි හතරම පරීක්ෂා කරන්න.',
        ],
        'N(A,A) = ¬A • N(N(A,A),N(B,B)) = A + B',
      ],
      [
        84,
        ['Transistor design questions', 'ට්‍රාන්සිස්ටර සැලසුම් ගැටලු'],
        [
          'Calculate the required base current from collector current and current gain. Check that the voltage left after resistor drops keeps the transistor in the assumed region.',
          'සංග්‍රාහක ධාරාව හා ධාරා ලාභයෙන් අවශ්‍ය පාදම ධාරාව සොයන්න. ප්‍රතිරෝධක විභව බැස්මෙන් පසු ඉතිරි විභවය උපකල්පිත කලාපය පවත්වා ගනීදැයි බලන්න.',
        ],
        'Iᴄ = 1 mA, β = 100 ⇒ Iʙ = 10 μA',
      ],
      [
        85,
        ['Light threshold of a comparator', 'සංසන්දකයක ආලෝක එළිපත්ත'],
        [
          'A 20 kΩ resistor connects the inverting input to +15 V. A light-dependent resistor connects it to −15 V. Two equal resistors hold the non-inverting input at 0 V. Increasing the light reduces the LDR resistance. Below 20 kΩ the inverting input becomes negative, so the output rises to about +13 V and lights the LED. Above 20 kΩ the output is about −13 V.',
          'ප්‍රතිලෝම ආදානය 20 kΩ ප්‍රතිරෝධයක් හරහා +15 V ටත් ආලෝක සංවේදී ප්‍රතිරෝධයක් හරහා −15 V ටත් සම්බන්ධ වේ. සමාන ප්‍රතිරෝධ දෙකකින් ප්‍රතිලෝම නොවන ආදානය 0 V හි තබයි. ආලෝකය වැඩි වන විට LDR ප්‍රතිරෝධය අඩු වේ. එය 20 kΩ ට අඩු වූ විට ප්‍රතිලෝම ආදාන විභවය ඍණ වන නිසා ප්‍රතිදානය +13 V පමණ දක්වා ඉහළ ගොස් LED එක දැල්වේ. 20 kΩ ට වැඩි විට ප්‍රතිදානය −13 V පමණ වේ.',
        ],
        'V₊ = 0 V • V₋ = −15 V + 30 V × Rᴸᴰᴿ/(20 kΩ + Rᴸᴰᴿ) • Rᴸᴰᴿ = 20 kΩ ⇒ V₋ = 0 V',
      ],
      [
        89,
        ['Light-dependent control and alarms', 'ආලෝක සංවේදී පාලන හා අනතුරු ඇඟවීම්'],
        [
          'An LDR has lower resistance in bright light. With the LDR below a fixed resistor the divider voltage falls as light increases. Compare with a threshold, then use a truth table to combine light and switch inputs.',
          'ආලෝකය වැඩි විට LDR ප්‍රතිරෝධය අඩු වේ. ස්ථිර ප්‍රතිරෝධකයට පහළින් LDR යෙදූ විට ආලෝකය වැඩි වීමෙන් බෙදුම් විභවය අඩු වේ. සීමා අගයට සසඳා ආලෝක හා ස්විච ආදාන සත්‍යතා වගුවක එක් කරන්න.',
        ],
        'Vₒ = VₛRᴸᴰᴿ/(R + Rᴸᴰᴿ) • Rᴸᴰᴿ = R ⇒ Vₒ = Vₛ/2',
      ],
    ],
  },
  {
    id: 'properties-of-matter',
    grade: 13,
    title: ['Properties of matter', 'පදාර්ථයේ ගුණ'],
    notes: [
      [
        3,
        ['Elasticity, stress and strain', 'ප්‍රත්‍යාස්ථතාව, ප්‍රත්‍යාබලය හා වික්‍රියාව'],
        [
          'An elastic body regains its dimensions after unloading. Tensile stress is normal force per original area. Tensile strain is extension divided by original length and has no units.',
          'ප්‍රත්‍යාස්ථ වස්තුවක් භාරය ඉවත් කළ විට මුල් මාන ලබාගනී. ආතන්‍ය ප්‍රත්‍යාබලය මුල් ඒකක වර්ගඵලයට ලම්බ බලයයි. ආතන්‍ය වික්‍රියාව විතතිය හා මුල් දිග අතර ඒකක රහිත අනුපාතයයි.',
        ],
        'σ = F/A • ε = ΔL/L • 1 Pa = 1 N m⁻²',
      ],
      [
        6,
        ['Hooke’s law and Young’s modulus', 'හුක් නියමය හා යං මාපාංකය'],
        [
          'Up to the proportional limit extension is proportional to tension. The initial slope of a stress–strain graph is Young’s modulus. Beyond the elastic limit unloading leaves permanent strain.',
          'සමානුපාතික සීමාව තෙක් විතතිය ආතතියට සමානුපාතිකය. ප්‍රත්‍යාබල වික්‍රියා ප්‍රස්තාරයේ මුල් අනුක්‍රමණය යං මාපාංකයයි. ප්‍රත්‍යාස්ථ සීමාව ඉක්මවූ විට භාරය ඉවත් කළ පසුත් ස්ථිර වික්‍රියාවක් ඉතිරි වේ.',
        ],
        'F = kΔL • Y = FL/(AΔL) • k = YA/L',
      ],
      [
        7,
        ['Energy stored in a stretched wire', 'ඇදි කම්බියක ගබඩා ශක්තිය'],
        [
          'The area below a force–extension graph equals work done. In the linear region it is a triangle. Dividing by original volume gives strain energy per unit volume.',
          'බල විතති ප්‍රස්තාරය යට වර්ගඵලය කළ කාර්යයයි. රේඛීය කලාපයේ එය ත්‍රිකෝණයකි. මුල් පරිමාවෙන් බෙදූ විට ඒකක පරිමාවක වික්‍රියා ශක්තිය ලැබේ.',
        ],
        'U = ½FΔL • U/(AL) = ½σε = σ²/(2Y)',
      ],
      [
        9,
        ['Shear and bulk moduli', 'විරූපණ හා පරිමා මාපාංක'],
        [
          'Shear changes the shape of a solid. Uniform pressure changes its volume. Each modulus is the ratio of the corresponding stress to the magnitude of its strain.',
          'විරූපණ බලයකින් ඝනයක හැඩය වෙනස් වේ. ඒකාකාර පීඩනයකින් එහි පරිමාව වෙනස් වේ. එක් එක් මාපාංකය අදාළ ප්‍රත්‍යාබලය හා වික්‍රියාවේ විශාලත්වය අතර අනුපාතයයි.',
        ],
        'G = Fh/(Ax) • K = −V Δp/ΔV',
      ],
      [
        10,
        ['Hysteresis and energy loss', 'පසුගාමිතාව හා ශක්ති හානිය'],
        [
          'A rubber sample can follow different paths on loading and unloading. The area between these curves on a force–extension graph is energy dissipated per cycle.',
          'රබර් නියැදියක භාරය වැඩි කරන හා අඩු කරන විට වෙනස් පථ ලැබිය හැකිය. බල විතති ප්‍රස්තාරයේ වක්‍ර දෙක අතර වර්ගඵලය එක් චක්‍රයකදී හානි වන ශක්තියයි.',
        ],
        'ΔE = W(in) − W(out)',
      ],
      [
        14,
        ['Viscosity and velocity gradient', 'දුස්ස්‍රාවිතාව හා ප්‍රවේග අනුක්‍රමණය'],
        [
          'Adjacent fluid layers moving at different speeds exert tangential forces. In a Newtonian fluid shear stress is proportional to velocity gradient. The force opposes relative motion.',
          'විවිධ වේගවලින් යන අසල්වැසි තරල ස්තර ස්පර්ශීය බල යොදයි. නිව්ටෝනීය තරලයක විරූපණ ප්‍රත්‍යාබලය ප්‍රවේග අනුක්‍රමණයට සමානුපාතිකය. බලය සාපේක්ෂ චලිතයට විරුද්ධය.',
        ],
        'F/A = η dv/dy • F = ηAv/d • [η] = Pa s',
      ],
      [
        15,
        ['Stokes’ law', 'ස්ටෝක්ස් නියමය'],
        [
          'For slow motion of a small sphere in a large volume of viscous fluid, drag is proportional to radius, viscosity and speed. Dimensional analysis gives these powers but cannot give the factor 6π.',
          'විශාල දුස්ස්‍රාවී තරලයක් තුළ සෙමින් යන කුඩා ගෝලයක ප්‍රතිරෝධී බලය අරය, දුස්ස්‍රාවිතාව හා වේගයට සමානුපාතිකය. මාන විශ්ලේෂණයෙන් බල දර්ශක ලැබුණත් 6π නොලැබේ.',
        ],
        'F = 6πηrv • [η] = M L⁻¹ T⁻¹',
      ],
      [
        17,
        ['Terminal speed of a sphere', 'ගෝලයක අන්ත ප්‍රවේගය'],
        [
          'Weight acts downwards. Upthrust and drag act upwards on a sinking sphere. As speed increases, drag increases until acceleration is zero. In the Stokes regime doubling radius quadruples terminal speed.',
          'බර පහළටත් ගිලෙන ගෝලයක උඩුකුරු තෙරපුම හා ප්‍රතිරෝධය ඉහළටත් ක්‍රියා කරයි. වේගය සමග ප්‍රතිරෝධය වැඩි වී ත්වරණය ශූන්‍ය වේ. ස්ටෝක්ස් නියමය වලංගු විට අරය දෙගුණ කළහොත් අන්ත ප්‍රවේගය සිව්ගුණ වේ.',
        ],
        'mg = U + 6πηrvₜ • vₜ = 2r²g(ρₛ − ρ𝒻)/(9η)',
      ],
      [
        18,
        ['Coaxial wires and thermal expansion', 'සමක්ෂ කම්බි හා තාප ප්‍රසාරණය'],
        [
          'When a solid core and a hollow sleeve share a load, use the area of each material separately. For a temperature change, calculate the free thermal expansions before applying the constraint of a common length.',
          'ඝන මැද දණ්ඩක් හා එය වටා ඇති කුහර නළයක් භාරයක් දරන විට එක් එක් ද්‍රව්‍යයේ හරස්කඩ වර්ගඵල වෙන වෙනම ගන්න. උෂ්ණත්වය වෙනස් වූ විට අවසාන දිග සමාන කිරීමේ කොන්දේසිය යෙදීමට පෙර නිදහස් තාප ප්‍රසාරණ ගණනය කරන්න.',
        ],
        'A₁ = πr² • A₂ = π(R² − r²) • ΔL = αLΔT',
      ],
      [
        19,
        ['Viscosity from two terminal speeds', 'ආන්ත වේග දෙකකින් දුස්ස්‍රාවිතාව සෙවීම'],
        [
          'An extra upward pull slows a falling sphere. At the new terminal speed the reduction in viscous drag equals the pull.',
          'අමතර ඉහළට ඇදීමක් නිසා ගිලෙන ගෝලයේ වේගය අඩු වේ. නව ආන්ත වේගයේදී දුස්ස්‍රාවී බලයේ අඩුව අමතර ඇදීමේ බලයට සමානය.',
        ],
        'T = 6πηr(v₁ − v₂)',
      ],
      [
        20,
        ['Copper and iron wires in series', 'ශ්‍රේණිගත තඹ හා යකඩ කම්බි'],
        [
          'The same force stretches both parts of the wire. Add their extensions to find the change in total length and their strain energies to find the total work.',
          'කම්බියේ කොටස් දෙකම දික් කරන්නේ එකම බලයයි. මුළු දිගෙහි වෙනස සෙවීමට විතති එකතු කරන්න. මුළු කාර්යය සෙවීමට වික්‍රියා ශක්ති එකතු කරන්න.',
        ],
        'ΔL = F[L₁/(A₁Y₁) + L₂/(A₂Y₂)] • W = ½FΔL',
      ],
      [
        21,
        [
          'Keeping a bar level with steel and brass wires',
          'වානේ හා පිත්තල කම්බි ආධාරයෙන් දණ්ඩක් තිරස්ව තබා ගැනීම',
        ],
        [
          'Two 2 m wires support the ends of a light 0.20 m bar carrying a central load of 100 N. Each wire supports 50 N. Find the extension and stored energy of the 0.60 mm diameter steel wire with Young modulus 2 × 10¹¹ Pa. For the bar to stay horizontal, the brass wire must extend equally. Its modulus is half that of steel, so its area must be twice as large.',
          'දිග 0.20 m වූ සැහැල්ලු දණ්ඩක දෙකෙළවර 2 m බැගින් දිග කම්බි දෙකකින් එල්ලා මැදට 100 N භාරයක් යොදයි. එක් කම්බියක් 50 N බැගින් දරයි. විෂ්කම්භය 0.60 mm හා යං මාපාංකය 2 × 10¹¹ Pa වූ වානේ කම්බියේ විතතිය හා ගබඩා වූ ශක්තිය සොයන්න. දණ්ඩ තිරස්ව පැවතීමට පිත්තල කම්බියත් එම ප්‍රමාණයෙන්ම දික් විය යුතුය. පිත්තලවල යං මාපාංකය වානේවල අගයෙන් අඩක් නිසා හරස්කඩ වර්ගඵලය දෙගුණයක් විය යුතුය.',
        ],
        'A = π(0.30 × 10⁻³)² ≈ 2.83 × 10⁻⁷ m² • ΔL = 50 × 2/(AY) ≈ 1.77 mm • U = ½FΔL ≈ 0.0442 J • d₂ = √2 × 0.60 mm ≈ 0.85 mm',
      ],
      [
        25,
        ['Surface tension and molecular forces', 'පෘෂ්ඨික ආතතිය හා අණුක බල'],
        [
          'Molecules in the bulk experience attractions in all directions. Creating extra surface requires work. Surface tension acts tangentially to the surface and perpendicular to a line drawn on it.',
          'ද්‍රවය තුළ අණුවකට සෑම දිශාවෙන්ම ආකර්ෂණ ඇත. අලුත් පෘෂ්ඨයක් සෑදීමට කාර්යය අවශ්‍යය. පෘෂ්ඨික ආතතිය පෘෂ්ඨයට ස්පර්ශීයව හා එය මත ඇඳි රේඛාවකට ලම්බව ක්‍රියා කරයි.',
        ],
        'γ = F/L • 1 N m⁻¹ = 1 J m⁻²',
      ],
      [
        28,
        ['Excess pressure across curved surfaces', 'වක්‍ර පෘෂ්ඨ හරහා අතිරික්ත පීඩනය'],
        [
          'Balance the pressure force on a hemisphere against the tension around its rim. A liquid drop has one interface. A thin soap bubble has two. Smaller bubbles have higher excess pressure.',
          'අර්ධගෝලය මත පීඩන බලය දාරය වටා ආතති බලයට සමාන කරන්න. ද්‍රව බිඳුවකට එක් පෘෂ්ඨයක් හා තුනී සබන් බුබුලකට පෘෂ්ඨ දෙකක් ඇත. කුඩා බුබුලේ අතිරික්ත පීඩනය වැඩිය.',
        ],
        'Δpπr² = 2πrγ • Δp(drop) = 2γ/r • Δp(soap) = 4γ/r',
      ],
      [
        31,
        ['Contact angle and capillary rise', 'ස්පර්ශ කෝණය හා කේශික උද්ගමනය'],
        [
          'Measure contact angle through the liquid. The vertical component of surface tension around the tube supports the liquid column. An obtuse angle gives a depression.',
          'ස්පර්ශ කෝණය ද්‍රවය තුළින් මනින්න. නළය වටා පෘෂ්ඨික ආතතියේ සිරස් සංරචකය ද්‍රව කඳ දරයි. මහා කෝණයකදී අවපාතයක් ලැබේ.',
        ],
        '2πrγ cos θ = πr²hρg • h = 2γ cos θ/(ρgr)',
      ],
      [
        34,
        ['Pressure across two menisci', 'වක්‍ර ද්‍රව පෘෂ්ඨ දෙකක පීඩන වෙනස'],
        [
          'Mark the pressure just inside each end of the liquid column. A smaller radius of curvature gives a larger pressure jump. Use the vertical separation of the ends to find the hydrostatic pressure difference.',
          'ද්‍රව කඳේ කෙළවර දෙකේ පෘෂ්ඨවලට ඇතුළතින් පීඩන ලකුණු කරන්න. වක්‍රතා අරය අඩු වන විට පීඩන වෙනස වැඩි වේ. ද්‍රවස්ථිතික පීඩන වෙනස සෙවීමට දෙකෙළවර අතර සිරස් දුර ගන්න.',
        ],
        'Δp = 2γ/R • ρgh = 2γ(1/R₁ ± 1/R₂)',
      ],
      [
        36,
        ['Work to stretch a soap film', 'සබන් පටලයක් ඇදීමට කරන කාර්යය'],
        [
          'Both sides of a soap film pull on a movable wire. Moving it by x increases total surface area by twice the length times x. Work per unit added area is the surface tension.',
          'සබන් පටලයේ පෘෂ්ඨ දෙකම චල කම්බිය අදියි. x දුරකට ගෙන යන විට මුළු පෘෂ්ඨ වර්ගඵලය දිග හා x ගුණිතයේ දෙගුණයකින් වැඩි වේ. වැඩි වූ ඒකක වර්ගඵලයට කළ කාර්යය පෘෂ්ඨික ආතතියයි.',
        ],
        'F = 2γL • W = Fx = 2γLx = γΔA',
      ],
      [
        37,
        ['Rise and radius of curvature', 'කේශික උස හා වක්‍රතා අරය'],
        [
          'Distinguish the tube radius r from the radius R of the curved liquid surface. For complete wetting the two are equal.',
          'නළයේ අරය r හා ද්‍රව පෘෂ්ඨයේ වක්‍රතා අරය R වෙන් කර හඳුනා ගන්න. සම්පූර්ණයෙන් තෙත් වන විට ඒවා සමාන වේ.',
        ],
        'r = R cos θ • ρgh = 2γ/R',
      ],
      [
        38,
        ['Finding the contact angle from two capillary rises', 'කේශික උස දෙකකින් ස්පර්ශ කෝණය සෙවීම'],
        [
          'A liquid of density 800 kg/m³ rises through 6 cm in a tube of radius 0.40 mm. With zero contact angle and g = 10 m/s², balance the upward surface tension force against the weight of the liquid column. In a tube of a different material with the same radius, the same liquid rises 4 cm. Divide the two height equations to find the new contact angle.',
          'ඝනත්වය 800 kg/m³ වූ ද්‍රවයක් අරය 0.40 mm වූ නළයක 6 cm ඉහළ නගී. ස්පර්ශ කෝණය ශූන්‍ය හා g = 10 m/s² ලෙස ගෙන ඉහළට ඇති පෘෂ්ඨික ආතති බලය ද්‍රව කඳේ බරට සමාන කරන්න. එම අරයම ඇති වෙනත් ද්‍රව්‍යයකින් සෑදූ නළයක එම ද්‍රවය 4 cm ඉහළ නගී. නව ස්පර්ශ කෝණය සෙවීමට උස සඳහා ලැබෙන සමීකරණ දෙක බෙදන්න.',
        ],
        '2πrγ cos θ = πr²hρg • γ = h₁ρgr/2 = 0.06 × 800 × 10 × 0.00040/2 = 0.096 N/m • cos θ = h₂/h₁ = 4/6 ⇒ θ ≈ 48.2°',
      ],
      [
        39,
        ['Bubble at a submerged tube tip', 'ගිලුණු නළ අගක බුබුල'],
        [
          'At maximum pressure a bubble at a circular opening is hemispherical. Add the hydrostatic pressure at the opening to the pressure needed for the curved liquid surface.',
          'වෘත්තාකාර විවරයේ බුබුල අර්ධගෝලීය වන විට අවශ්‍ය පීඩනය උපරිමය. විවරයේ ජලස්ථිතික පීඩනයට වක්‍ර ද්‍රව පෘෂ්ඨයට අවශ්‍ය අතිරික්ත පීඩනය එක් කරන්න.',
        ],
        'p − p₀ = ρgh + 2γ/r • h = 5 mm ⇒ 800 × 10 × 0.005 + 2(0.096)/0.0004 = 520 Pa',
      ],
      [
        40,
        ['Rise between parallel plates', 'සමාන්තර තහඩු අතර කේශික නැගීම'],
        [
          'The contact lines on the two facing walls support the weight of the water between the plates. Ignore the short ends when the gap is small compared with the width.',
          'මුහුණට මුහුණ ඇති තහඩු දෙකේ ස්පර්ශ රේඛා මඟින් තහඩු අතර ඇති ජලයේ බර දරයි. පළලට සාපේක්ෂව පරතරය කුඩා නම් කෙටි කෙළවරවල් නොසලකන්න.',
        ],
        '2γL cos θ = ρgLdh',
      ],
      [
        41,
        ['Pressure balance in a tube', 'නළයක පීඩන සමතුලිතතාව'],
        [
          'Trace pressure from the atmosphere through each curved surface. Add ρgh on going down a column and subtract it on going up. Count two interfaces for the soap bubble and one at each liquid meniscus.',
          'වායුගෝලයේ සිට එක් එක් වක්‍ර පෘෂ්ඨය හරහා පීඩනය සොයන්න. ද්‍රව කඳක පහළට යන විට ρgh එකතු කර ඉහළට යන විට අඩු කරන්න. සබන් බුබුලට පෘෂ්ඨ දෙකක් හා එක් එක් ද්‍රව වක්‍ර පෘෂ්ඨයට එක බැගින් ගන්න.',
        ],
        'ρgh = 2γ₁/r − 4γ₂/R • (288 − 112) Pa / (1000 × 10) = 0.0176 m = 1.76 cm',
      ],
    ],
  },
  {
    id: 'matter-radiation',
    grade: 13,
    title: ['Matter and radiation', 'පදාර්ථය හා විකිරණ'],
    notes: [
      [
        3,
        ['Thermal radiation and the black body', 'තාප විකිරණය හා කෘෂ්ණ වස්තුව'],
        [
          'All bodies above absolute zero emit radiation. A black body absorbs all incident radiation at every wavelength. A small hole in a cavity approximates a black body through repeated internal reflections.',
          'නිරපේක්ෂ ශූන්‍යයට ඉහළ සියලු වස්තු විකිරණ නිකුත් කරයි. කෘෂ්ණ වස්තුවක් සෑම තරංග ආයාමයකම පතන විකිරණ සියල්ල අවශෝෂණය කරයි. කුහරයක කුඩා සිදුරක් නැවත නැවත සිදුවන පරාවර්තන නිසා කෘෂ්ණ වස්තුවකට ආසන්න වේ.',
        ],
        'a = 1 • ε = 1',
      ],
      [
        5,
        ['Black-body spectrum and Wien’s law', 'කෘෂ්ණ වස්තු වර්ණාවලිය හා වීන් නියමය'],
        [
          'As absolute temperature rises, the peak of the wavelength spectrum shifts towards shorter wavelengths. The area under the spectral power curve gives total power.',
          'නිරපේක්ෂ උෂ්ණත්වය ඉහළ යන විට තරංග ආයාම වර්ණාවලියේ මුදුන කෙටි තරංග ආයාම දෙසට යයි. වර්ණාවලි ක්ෂමතා වක්‍රය යට වර්ගඵලය මුළු ක්ෂමතාවයි.',
        ],
        'λₘₐₓT ≈ 2.90 × 10⁻³ m K • T = 2900 K ⇒ λₘₐₓ ≈ 1 μm',
      ],
      [
        7,
        ['Stefan–Boltzmann law', 'ස්ටෙෆාන් බෝල්ට්ස්මාන් නියමය'],
        [
          'Power emitted per unit area of a black body is proportional to the fourth power of absolute temperature. For a real grey surface include emissivity and subtract radiation absorbed from its surroundings.',
          'කෘෂ්ණ වස්තුවක ඒකක වර්ගඵලයෙන් නිකුත් වන ක්ෂමතාව නිරපේක්ෂ උෂ්ණත්වයේ හතරවන බලයට සමානුපාතිකය. සැබෑ අළු පෘෂ්ඨයකට විමෝචකතාව යොදා පරිසරයෙන් අවශෝෂණය වන විකිරණ අඩු කරන්න.',
        ],
        'P = εσAT⁴ • P(net) = εσA(T⁴ − T₀⁴) • σ ≈ 5.67 × 10⁻⁸ W m⁻² K⁻⁴',
      ],
      [
        10,
        ['Planck’s quantum and photons', 'ප්ලාන්ක්ගේ ක්වොන්ටම හා ෆෝටෝන'],
        [
          'Radiation of frequency f exchanges energy in discrete packets. At the same power a longer wavelength corresponds to less energy per photon and a greater photon rate.',
          'f සංඛ්‍යාතයේ විකිරණ විවික්ත ශක්ති පැකට් ලෙස ශක්තිය හුවමාරු කරයි. එකම ක්ෂමතාවේදී වැඩි තරංග ආයාමයක ෆෝටෝනයකට අඩු ශක්තියක් හා වැඩි ෆෝටෝන ශීඝ්‍රතාවක් ලැබේ.',
        ],
        'E = hf = hc/λ • h ≈ 6.626 × 10⁻³⁴ J s • N/t = Pλ/(hc)',
      ],
      [
        12,
        ['Photoelectric emission', 'ප්‍රකාශ විද්‍යුත් විමෝචනය'],
        [
          'Light above the threshold frequency releases electrons from a metal surface. A negatively charged clean zinc plate can discharge under ultraviolet light. The work function is the minimum energy required to free an electron.',
          'සීමා සංඛ්‍යාතයට ඉහළ ආලෝකයෙන් ලෝහ මතුපිටින් ඉලෙක්ට්‍රෝන නිකුත් වේ. ඍණ ආරෝපිත පිරිසිදු සින්ක් තහඩුවක් පාරජම්බුල ආලෝකයෙන් විසර්ජනය විය හැකිය. ඉලෙක්ට්‍රෝනයක් නිදහස් කිරීමට අවශ්‍ය අවම ශක්තිය කාර්ය ශ්‍රිතයයි.',
        ],
        'φ = hf₀ • λ₀ = hc/φ',
      ],
      [
        14,
        ['Photocurrent and stopping potential', 'ප්‍රකාශ ධාරාව හා නැවතුම් විභවය'],
        [
          'At fixed frequency above threshold, more intense light raises saturation current. A reverse voltage stops successively faster electrons. At the stopping potential even the fastest do not reach the collector.',
          'සීමාවට ඉහළ නියත සංඛ්‍යාතයක තීව්‍රතාව වැඩි කිරීමෙන් සංතෘප්ත ධාරාව වැඩි වේ. ප්‍රති විභවය වැඩි කළ විට ක්‍රමයෙන් වැඩි වේග ඇති ඉලෙක්ට්‍රෝනද නවතී. නැවතුම් විභවයේදී වේගවත්ම ඒවාද සංග්‍රාහකයට නොයයි.',
        ],
        'eVₛ = Kₘₐₓ = ½mvₘₐₓ²',
      ],
      [
        16,
        ['Einstein’s photoelectric equation', 'අයින්ස්ටයින්ගේ ප්‍රකාශ විද්‍යුත් සමීකරණය'],
        [
          'One electron absorbs one photon in the basic model. Energy left after overcoming the work function becomes maximum kinetic energy. A stopping-potential versus frequency graph has slope h/e.',
          'මූලික ආකෘතියේ එක් ඉලෙක්ට්‍රෝනයක් එක් ෆෝටෝනයක් අවශෝෂණය කරයි. කාර්ය ශ්‍රිතය ඉක්මවා ඉතිරි ශක්තිය උපරිම චාලක ශක්තිය වේ. නැවතුම් විභව සංඛ්‍යාත ප්‍රස්තාරයේ අනුක්‍රමණය h/e වේ.',
        ],
        'hf = φ + Kₘₐₓ • Vₛ = (h/e)f − φ/e',
      ],
      [
        18,
        ['de Broglie matter waves', 'ද බ්‍රොග්ලි පදාර්ථ තරංග'],
        [
          'A moving particle has wavelength inversely proportional to momentum. Electron diffraction demonstrates wave behaviour. For a nonrelativistic electron accelerated from rest use the energy gained from the potential difference.',
          'චලනය වන අංශුවක තරංග ආයාමය ගම්‍යතාවට ප්‍රතිලෝමව සමානුපාතිකය. ඉලෙක්ට්‍රෝන විවර්තනය තරංග හැසිරීම පෙන්වයි. නිශ්චලතාවෙන් ත්වරණය කළ අඩු වේග ඉලෙක්ට්‍රෝනයකට විභව අන්තරයෙන් ලැබෙන ශක්තිය ගන්න.',
        ],
        'λ = h/p • p = √(2mK) • λ = h/√(2meV)',
      ],
      [
        22,
        ['X-ray production and spectrum', 'එක්ස් කිරණ නිපදවීම හා වර්ණාවලිය'],
        [
          'Electrons emitted by a heated cathode accelerate towards a metal target. Deceleration gives a continuous spectrum. Transitions into inner-shell vacancies produce characteristic lines. The tube voltage sets the shortest wavelength.',
          'රත් කළ කැතෝඩයෙන් නිකුත් වූ ඉලෙක්ට්‍රෝන ලෝහ ඉලක්කය දෙසට ත්වරණය වේ. මන්දනයෙන් අඛණ්ඩ වර්ණාවලියක්ද අභ්‍යන්තර කවච පුරප්පාඩුවලට සංක්‍රමණයෙන් ලාක්ෂණික රේඛාද ලැබේ. නළ වෝල්ටීයතාව කෙටිම තරංග ආයාමය තීරණය කරයි.',
        ],
        'eV = hfₘₐₓ = hc/λₘᵢₙ • 50 kV ⇒ λₘᵢₙ ≈ 0.0248 nm',
      ],
      [
        24,
        ['Radiated energy and mass', 'විකිරණ ශක්තිය හා ස්කන්ධය'],
        [
          'For a spherical emitter use the full surface area. Divide luminosity by photon energy to estimate the number emitted per second for monochromatic light. Mass equivalent lost per second follows from mass–energy equivalence.',
          'ගෝලීය විමෝචකයක මුළු පෘෂ්ඨ වර්ගඵලය ගන්න. ඒකවර්ණ ආලෝකයට තත්පරයක ෆෝටෝන ගණන සෙවීමට මුළු ක්ෂමතාව ෆෝටෝන ශක්තියෙන් බෙදන්න. තත්පරයක ස්කන්ධ හානිය ස්කන්ධ ශක්ති සම්බන්ධයෙන් ලැබේ.',
        ],
        'A = 4πR² • E = mc² • 3.74 × 10²⁶ W / c² ≈ 4.16 × 10⁹ kg s⁻¹',
      ],
      [
        26,
        ['Photon energy in electronvolts', 'ඉලෙක්ට්‍රෝන වෝල්ට්වලින් ෆෝටෝන ශක්තිය'],
        [
          'Convert the wavelength to nanometres for the numerical shortcut. Subtract the metal’s work function in the same units. A negative difference means no single-photon emission.',
          'කෙටි ක්‍රමයට තරංග ආයාමය නැනෝමීටරවලින් ගන්න. එම ඒකකයෙන්ම ලෝහයේ කාර්ය ශ්‍රිතය අඩු කරන්න. වෙනස ඍණ නම් තනි ෆෝටෝනයකින් විමෝචනය සිදු නොවේ.',
        ],
        '1 eV ≈ 1.602 × 10⁻¹⁹ J • E/eV ≈ 1240/(λ/nm) • 500 nm ⇒ 2.48 eV',
      ],
      [
        28,
        ['Radioactivity and alpha decay', 'විකිරණශීලීතාව හා ඇල්ෆා ක්ෂය'],
        [
          'An unstable nucleus can emit a helium nucleus containing two protons and two neutrons. Its mass number falls by four and atomic number by two. Balance both numbers in a decay equation.',
          'අස්ථායී න්‍යෂ්ටියකින් ප්‍රෝටෝන දෙකක් හා නියුට්‍රෝන දෙකක් ඇති හීලියම් න්‍යෂ්ටියක් නිකුත් විය හැකිය. ස්කන්ධ ක්‍රමාංකය හතරකින් හා පරමාණු ක්‍රමාංකය දෙකකින් අඩු වේ. ක්ෂය සමීකරණයේ දෙකම තුලනය කරන්න.',
        ],
        '²³⁸₉₂U → ²³⁴₉₀Th + ⁴₂He',
      ],
      [
        30,
        ['Beta decay and gamma emission', 'බීටා ක්ෂය හා ගැමා විමෝචනය'],
        [
          'In beta-minus decay a neutron changes to a proton, electron and antineutrino. In beta-plus decay a proton in a nucleus changes to a neutron, positron and neutrino. Gamma emission lowers excitation energy without changing either nuclear number.',
          'බීටා ඍණ ක්ෂයේදී නියුට්‍රෝනයක් ප්‍රෝටෝනයක්, ඉලෙක්ට්‍රෝනයක් හා ප්‍රතිනියුට්‍රිනෝවක් බවට හැරේ. බීටා ධන ක්ෂයේදී න්‍යෂ්ටියේ ප්‍රෝටෝනයකින් නියුට්‍රෝනයක්, පොසිට්‍රෝනයක් හා නියුට්‍රිනෝවක් ලැබේ. ගැමා විමෝචනයේදී ක්‍රමාංක වෙනස් නොවී ශක්තිය අඩු වේ.',
        ],
        'n → p + e⁻ + ν̅ₑ • p → n + e⁺ + νₑ • X* → X + γ',
      ],
      [
        32,
        ['Activity and half-life', 'සක්‍රියතාව හා අර්ධ ආයු කාලය'],
        [
          'Each nucleus has a constant probability of decay per unit time. Activity is proportional to the number remaining. Subtract background count rate before finding the time for a measured rate to halve.',
          'එක් එක් න්‍යෂ්ටියට ඒකක කාලයකදී ක්ෂය වීමේ නියත සම්භාවිතාවක් ඇත. සක්‍රියතාව ඉතිරි න්‍යෂ්ටි ගණනට සමානුපාතිකය. මැනූ ශීඝ්‍රතාව අඩක් වීමට කාලය සෙවීමට පෙර පසුබිම් ගණන අඩු කරන්න.',
        ],
        'N = N₀ exp(−λt) • A = λN • T½ = ln(2)/λ • 3T½ ⇒ N₀/8',
      ],
      [
        34,
        ['Geiger–Müller counter', 'ගයිගර් මුලර් ගණකය'],
        [
          'Ionising radiation produces ion pairs in a gas. An avalanche gives a detectable pulse. Quenching ends the discharge. During the dead time another event may go uncounted.',
          'අයනීකාරක විකිරණයෙන් වායුවේ අයන යුගල ඇති වේ. අයන ගුණනයෙන් හඳුනාගත හැකි ස්පන්දයක් ලැබේ. නිවාරණයෙන් විසර්ජනය නවතී. අක්‍රිය කාලයේ තවත් සිදුවීමක් ගණන් නොගැනිය හැකිය.',
        ],
        'R(net) = R(total) − R(background) • 1 Bq = 1 s⁻¹',
      ],
      [
        36,
        ['Interpreting photoelectric graphs', 'ප්‍රකාශ විද්‍යුත් ප්‍රස්තාර කියවීම'],
        [
          'Read the stopping potential where current first reaches zero under reverse bias. For two metals the maximum-energy lines have the same slope but different threshold frequencies. For 500 nm light and a 2.3 eV work function find the excess energy.',
          'ප්‍රති නැඹුරුවේදී ධාරාව පළමුව ශූන්‍ය වන විභවය කියවන්න. ලෝහ දෙකක උපරිම ශක්ති රේඛාවල අනුක්‍රමණ සමාන වුවත් සීමා සංඛ්‍යාත වෙනස්ය. 500 nm ආලෝකයට හා 2.3 eV කාර්ය ශ්‍රිතයකට අතිරික්ත ශක්තිය සොයන්න.',
        ],
        'Kₘₐₓ ≈ 2.48 − 2.30 = 0.18 eV • Vₛ ≈ 0.18 V',
      ],
      [
        38,
        ['Radiation balance exercises', 'විකිරණ සමතුලිතතා අභ්‍යාස'],
        [
          'An object at steady temperature absorbs as much power as it emits if radiation is the only exchange. Use the projected area for a parallel incident beam and the full emitting area for a sphere.',
          'ශක්ති හුවමාරුව විකිරණයෙන් පමණක් නම් නියත උෂ්ණත්වයේදී අවශෝෂිත හා විමෝචිත ක්ෂමතා සමානය. සමාන්තර කදම්බයට ප්‍රක්ෂේපිත වර්ගඵලයත් ගෝලයක විමෝචනයට මුළු පෘෂ්ඨයත් ගන්න.',
        ],
        'IπR² = 4πR²σT⁴ ⇒ T = [I/(4σ)]^(1/4)',
      ],
      [
        40,
        ['Recoil when a photon is absorbed', 'ෆෝටෝනයක් අවශෝෂණයේදී ඇති වන ප්‍රතිචලනය'],
        [
          'An initially stationary atom of mass 6.6 × 10⁻²⁶ kg absorbs a photon of energy 9.04 × 10⁻¹⁶ J. By momentum conservation the atom gains the photon momentum. Its recoil speed is much smaller than the speed of light, so use the classical kinetic energy expression. Only a small fraction of the photon energy becomes kinetic energy. The rest increases the internal energy of the atom.',
          'මුලින් නිශ්චලව ඇති 6.6 × 10⁻²⁶ kg ස්කන්ධයක් සහිත පරමාණුවක් 9.04 × 10⁻¹⁶ J ශක්තියක් ඇති ෆෝටෝනයක් අවශෝෂණය කරයි. ගම්‍යතා සංස්ථිතිය අනුව ෆෝටෝනයේ ගම්‍යතාව පරමාණුවට ලැබේ. ප්‍රතිචලන වේගය ආලෝකයේ වේගයට වඩා ඉතා අඩු බැවින් චාලක ශක්තියට සම්භාව්‍ය සමීකරණය යෙදිය හැකිය. ෆෝටෝන ශක්තියෙන් ඉතා සුළු කොටසක් චාලක ශක්තිය බවට පත් වී ඉතිරිය පරමාණුවේ අභ්‍යන්තර ශක්තිය වැඩි කරයි.',
        ],
        'p = E/c ≈ 3.01 × 10⁻²⁴ kg m/s • v = p/M ≈ 45.7 m/s • K = p²/(2M) ≈ 6.88 × 10⁻²³ J • K/E ≈ 7.61 × 10⁻⁸',
      ],
      [
        41,
        ['Peak wavelength and photon count', 'උපරිම තීව්‍රතාවට අදාළ තරංග ආයාමය හා ෆෝටෝන ගණන'],
        [
          'Apply Wien’s displacement law to a black body at 2900 K. Its peak wavelength is in the infrared. In a separate example, a source emits 5 W of monochromatic red light at 700 nm for 5 minutes. Divide the total radiant energy by the energy of one photon to count the photons.',
          '2900 K උෂ්ණත්වයේ පවතින කෘෂ්ණ වස්තුවකට වීන්ගේ විස්ථාපන නියමය යොදන්න. උපරිම තීව්‍රතාවට අදාළ තරංග ආයාමය අධෝරක්ත කලාපයේ පිහිටයි. තවත් උදාහරණයක 5 W ප්‍රභවයක් විනාඩි 5 ක් පුරා 700 nm තරංග ආයාමය සහිත ඒකවර්ණ රතු ආලෝකය නිකුත් කරයි. ෆෝටෝන ගණන සෙවීමට මුළු විකිරණ ශක්තිය එක් ෆෝටෝනයක ශක්තියෙන් බෙදන්න.',
        ],
        'λₘₐₓ = (2.90 × 10⁻³ m K)/2900 K = 1.00 μm • t = 5 × 60 = 300 s • E = Pt = 1500 J • N = Ptλ/(hc) ≈ 5.28 × 10²¹',
      ],
      [
        42,
        ['Comparing spectra and work functions', 'වර්ණාවලි හා කාර්ය ශ්‍රිත සැසඳීම'],
        [
          'A hotter emitter has a shorter peak wavelength. In a graph of maximum kinetic energy against frequency, the metal with the larger horizontal intercept has the larger work function.',
          'උණුසුම් විමෝචකයේ මුදුනට අදාළ තරංග ආයාමය කුඩාය. සංඛ්‍යාතයට එරෙහි උපරිම චාලක ශක්ති ප්‍රස්තාරයේ වැඩි තිරස් අන්තඃඛණ්ඩය ඇති ලෝහයේ කාර්ය ශ්‍රිතය වැඩිය.',
        ],
        'T₁/T₂ = λ₂/λ₁ • φ₂ − φ₁ = h(f₀₂ − f₀₁)',
      ],
      [
        46,
        ['Converting frequency, energy and speed', 'සංඛ්‍යාතය, ශක්තිය හා වේගය සම්බන්ධ කිරීම'],
        [
          'First determine whether the incident wavelength is short enough for emission. Use the excess energy in joules and the electron mass in kilograms for the fastest electron speed.',
          'මුලින්ම පතන තරංග ආයාමය විමෝචනයට ප්‍රමාණවත් තරම් කෙටිදැයි සොයන්න. වේගවත්ම ඉලෙක්ට්‍රෝනයේ වේගයට අතිරික්ත ශක්තිය ජූල්වලින් හා ඉලෙක්ට්‍රෝන ස්කන්ධය කිලෝග්‍රෑම්වලින් ගන්න.',
        ],
        'λ < hc/φ ⇒ vₘₐₓ = √[2(hc/λ − φ)/mₑ]',
      ],
      [
        50,
        ['Measuring stopping potential', 'නැවතුම් විභවය මැනීම'],
        [
          'Illuminate the photocathode with monochromatic light. Change the collector potential from accelerating to retarding and record photocurrent. Repeat at different frequencies. The graph slope determines Planck’s constant.',
          'ප්‍රකාශ කැතෝඩයට ඒකවර්ණ ආලෝකය යොදන්න. සංග්‍රාහක විභවය ත්වරණයේ සිට මන්දනය දක්වා වෙනස් කර ප්‍රකාශ ධාරාව ලියන්න. විවිධ සංඛ්‍යාතවලට නැවත කරන්න. ප්‍රස්තාර අනුක්‍රමණයෙන් ප්ලාන්ක් නියතය ලැබේ.',
        ],
        'h = eΔVₛ/Δf • f₀ = φ/h',
      ],
      [
        52,
        ['Wave–particle duality', 'තරංග අංශු ද්වෛතය'],
        [
          'Light displays interference and transfers energy as photons. A beam of electrons shows diffraction by a crystal. For a given momentum a photon and an electron have the same de Broglie wavelength but different energy relations.',
          'ආලෝකය නිරෝධනය පෙන්වා ෆෝටෝන ලෙස ශක්තිය හුවමාරු කරයි. ඉලෙක්ට්‍රෝන කදම්බයක් ස්ඵටිකයකින් විවර්තනය වේ. එකම ගම්‍යතාවේ ෆෝටෝනයක හා ඉලෙක්ට්‍රෝනයක තරංග ආයාම සමාන වුවත් ශක්ති සම්බන්ධතා වෙනස්ය.',
        ],
        'p = h/λ • E(photon) = pc • K(electron) ≈ p²/(2mₑ)',
      ],
      [
        55,
        ['X-ray limits and energy conservation', 'එක්ස් කිරණ සීමා හා ශක්ති සංස්ථිතිය'],
        [
          'The highest-energy X-ray photon occurs when one electron transfers its entire kinetic energy to a photon. Increasing voltage raises the maximum frequency. Increasing tube current mainly increases photon rate.',
          'එක් ඉලෙක්ට්‍රෝනයක් සියලු චාලක ශක්තිය එක් ෆෝටෝනයකට දෙන විට උපරිම ශක්තිය ඇති එක්ස් කිරණ ෆෝටෝනය ලැබේ. වෝල්ටීයතාව වැඩි කළ විට උපරිම සංඛ්‍යාතය වැඩි වේ. නළ ධාරාව වැඩි කිරීමෙන් ප්‍රධාන වශයෙන් ෆෝටෝන ශීඝ්‍රතාව වැඩි වේ.',
        ],
        'K = eV • fₘₐₓ = eV/h • λₘᵢₙ ∝ 1/V',
      ],
    ],
  },
]
