import type { ChemistryUnit } from './model'

export const chemistry: ChemistryUnit[] = [
  {
    number: 1,
    grade: 12,
    title: ['Atomic structure', 'පරමාණුක ව්‍යුහය'],
    topics: [
      {
        code: '1.1',
        title: ['Evidence for a nucleus', 'න්‍යෂ්ටිය පිළිබඳ සාක්ෂි'],
        text: [
          'Cathode rays bend towards a positive plate whatever the cathode metal. Thomson placed these negative electrons in diffuse positive charge. Most alpha particles crossed gold foil, but a few rebounded. Rutherford inferred a tiny, dense, positive nucleus surrounded largely by empty space.',
          'කැතෝඩ ලෝහය කුමක් වුවත් කැතෝඩ කිරණ ධන තහඩුවට නැමේ. තොම්සන් ඍණ ඉලෙක්ට්‍රෝන විසිරුණු ධන ආරෝපණයක පිහිටුවීය. රන් පත හරහා ඇල්ෆා අංශු බොහොමයක් ගියත් කිහිපයක් ආපසු හැරීමෙන් රදර්ෆර්ඩ් කුඩා ඝන ධන න්‍යෂ්ටියක් හා විශාල හිස් අවකාශයක් යෝජනා කළේය.',
        ],
        example: 'α + ¹⁹⁷Au → α + ¹⁹⁷Au',
      },
      {
        code: '1.1',
        title: ['Nuclides and isotopes', 'නියුක්ලයිඩ හා සමස්ථානික'],
        text: [
          'Atomic number Z counts protons. Mass number A adds neutrons. Isotopes share Z but differ in A. Subtract the signed ionic charge from Z to count electrons. For relative atomic mass weight each isotopic mass by its abundance fraction.',
          'පරමාණුක ක්‍රමාංකය Z ප්‍රෝටෝන ගණනයි. ස්කන්ධ ක්‍රමාංකය A සඳහා නියුට්‍රෝන ද එක් කරයි. සමස්ථානිකවල Z සමාන නමුත් A වෙනස්ය. ඉලෙක්ට්‍රෝන ගණනට Z වෙතින් ලකුණ සහිත ආරෝපණය අඩු කරන්න. එක් එක් සමස්ථානික ස්කන්ධය බහුලතා භාගයෙන් ගුණ කර එකතු කළ විට සාපේක්ෂ පරමාණුක ස්කන්ධය ලැබේ.',
        ],
        example: '³⁷₁₇Cl⁻ → 17 p⁺, 20 n, 18 e⁻  •  35 × 0.75 + 37 × 0.25 = 35.5',
      },
      {
        code: '1.2',
        title: ['Waves and photons', 'තරංග හා ෆෝටෝන'],
        text: [
          'From radio to microwave, infrared, visible, ultraviolet, X and gamma rays, frequency and photon energy increase while wavelength falls. Convert nm to m first. A moving particle also has a de Broglie wavelength inversely proportional to momentum.',
          'රේඩියෝ, ක්ෂුද්‍ර, අධෝරක්ත, දෘශ්‍ය, පාරජම්බුල, X හා ගැමා අනුපිළිවෙළට සංඛ්‍යාතය හා ෆෝටෝන ශක්තිය වැඩි වී තරංග ආයාමය අඩු වේ. පළමුව nm මීටරවලට හරවන්න. අංශුවක ද බ්‍රොයි තරංග ආයාමය ගම්‍යතාවට ප්‍රතිලෝමව සමානුපාතිකය.',
        ],
        example: 'c = λν  •  E = hν = hc/λ  •  λ = h/p  •  500 nm → 6.00 × 10¹⁴ Hz → 3.98 × 10⁻¹⁹ J',
      },
      {
        code: '1.2',
        title: ['Wave and particle evidence', 'තරංග හා අංශු ස්වභාවයට සාක්ෂි'],
        text: [
          'Diffraction and interference reveal wave behaviour. In the photoelectric effect a photon transfers a fixed energy to an electron. Below a metal’s threshold frequency even bright light cannot eject electrons. Above it, higher frequency increases their maximum kinetic energy. More light of the same frequency increases the number emitted.',
          'විවර්තනය හා නිරෝධනය තරංග ස්වභාවය පෙන්වයි. ප්‍රකාශ විද්‍යුත් ආචරණයේදී ෆෝටෝනයක් ඉලෙක්ට්‍රෝනයකට ශක්තිය දෙයි. ලෝහයේ දේහලී සංඛ්‍යාතයට පහළින් තීව්‍ර ආලෝකයෙන් වුවද ඉලෙක්ට්‍රෝන පිට නොවේ. ඉන් ඉහළදී සංඛ්‍යාතය වැඩි කළ විට උපරිම චාලක ශක්තිය වැඩි වේ. එම සංඛ්‍යාතයේම තීව්‍රතාව වැඩි කළ විට පිටවන ඉලෙක්ට්‍රෝන ගණන වැඩි වේ.',
        ],
        example: 'hν₀ = Φ  •  KEₘₐₓ = hν − Φ',
      },
      {
        code: '1.3',
        title: ['Hydrogen line spectrum', 'හයිඩ්‍රජන් රේඛා වර්ණාවලිය'],
        text: [
          'In the Bohr model of hydrogen only discrete energies occur. A fall to a lower level emits the energy difference as a photon. Transitions ending at n = 1, 2 and 3 give the Lyman, Balmer and Paschen series. Lines converge as the levels get closer near ionization.',
          'බෝර් ආකෘතියේ හයිඩ්‍රජන් සඳහා ඇත්තේ නිශ්චිත ශක්ති මට්ටම්ය. පහළට සංක්‍රමණයේදී ශක්ති වෙනස ෆෝටෝනයක් ලෙස පිට වේ. n = 1, 2 හා 3 න් අවසන් වන ශ්‍රේණි පිළිවෙළින් ලයිමන්, බාමර් හා පාෂන් වේ. අයනීකරණ සීමාව අසල මට්ටම් ළං වන නිසා රේඛා ද ළං වේ.',
        ],
        example: 'Eₙ = −13.6/n² eV  •  3 → 2 ∶ 13.6(1/4 − 1/9) = 1.89 eV ≈ 656 nm',
      },
      {
        code: '1.3',
        title: ['Orbitals and quantum numbers', 'කාක්ෂික හා ක්වොන්ටම් අංක'],
        text: [
          'An orbital describes where an electron is likely to be found. n labels the shell. ℓ from 0 to n−1 labels subshells s, p, d, f. Each mℓ from −ℓ to +ℓ labels an orbital, with two spin choices. A 2p subshell has three orientations.',
          'ඉලෙක්ට්‍රෝනයක් හමුවීමේ සම්භාවිතාව කාක්ෂිකයෙන් විස්තර වේ. n කවචය ද 0 සිට n−1 දක්වා ℓ අගයන් s, p, d, f උපකවච ද දක්වයි. −ℓ සිට +ℓ දක්වා එක් එක් mℓ අගයට කාක්ෂිකයක් හා භ්‍රමණ අවස්ථා දෙකක් ඇත. 2p සඳහා දිශානති තුනකි.',
        ],
        example: '2p ∶ n = 2, ℓ = 1, mℓ = −1, 0, +1, mₛ = ±½  •  s² p⁶ d¹⁰ f¹⁴',
      },
      {
        code: '1.3',
        title: ['Orbital shape and capacity', 'කාක්ෂිකවල හැඩ හා ධාරිතාව'],
        text: [
          'An s orbital is spherical. The two lobes of a p orbital have opposite wavefunction signs, with a nodal plane through the nucleus. The three p orbitals lie along perpendicular axes. Shell 3 includes one s, three p and five d orbitals. Two electrons in each give a maximum of 18.',
          's කාක්ෂිකය ගෝලාකාරය. p කාක්ෂිකයේ පෙති දෙකේ තරංග ශ්‍රිතයේ ලකුණු ප්‍රතිවිරුද්ධය. ඒ අතර න්‍යෂ්ටිය හරහා නිෂ්පාත තලයක් ඇත. p කාක්ෂික තුන එකිනෙකට ලම්බ අක්ෂ දිගේ පිහිටයි. තුන්වන කවචයේ s එකක්, p තුනක් හා d පහක් ඇත. එක් කාක්ෂිකයකට දෙක බැගින් මුළු ඉලෙක්ට්‍රෝන 18ක් දැරිය හැකිය.',
        ],
        example: 'n² = 3² = 9  •  2n² = 18',
      },
      {
        code: '1.4',
        title: ['Ground state configurations', 'භූමි අවස්ථාවේ ඉලෙක්ට්‍රෝන වින්‍යාස'],
        text: [
          'Fill low energies first (Aufbau). Pauli allows two opposite spins per orbital. Hund places parallel singles before pairing in equal-energy orbitals. Check Cr and Cu exceptions. Remove outer 4s electrons before 3d when forming transition metal ions.',
          'අඩු ශක්ති කාක්ෂික පළමුව පුරවන්න. පවුලි අනුව එක් කාක්ෂිකයකට ප්‍රතිවිරුද්ධ භ්‍රමණ දෙකකි. හුන්ඩ් අනුව සමාන ශක්ති කාක්ෂිකවල යුගල වීමට පෙර සමාන්තරව තනිව පිරේ. Cr හා Cu ව්‍යතිරේකයි. අයන සෑදීමේදී 3d ට පෙර පිටත 4s ඉවත් කරන්න.',
        ],
        example: '1s 2s 2p 3s 3p 4s 3d 4p 5s  •  Cr [Ar]3d⁵4s¹  •  Cu [Ar]3d¹⁰4s¹  •  Fe³⁺ [Ar]3d⁵',
      },
      {
        code: '1.5',
        title: ['Periodic table and size', 'ආවර්තිතා වගුව හා විශාලත්වය'],
        text: [
          'The highest occupied shell usually gives the period. The subshell being filled gives the block. Across a main-group period increasing nuclear charge outweighs shielding, pulling electrons closer. New shells increase size down a group. Among isoelectronic ions more protons mean a smaller radius.',
          'සාමාන්‍යයෙන් පිරුණු ඉහළම කවචයෙන් ආවර්තයත් පිරෙන උපකවචයෙන් ගොනුවත් ලැබේ. ආවර්තය හරහා ආවරණයට වඩා න්‍යෂ්ටික ආරෝපණය වැඩි වන නිසා අරය අඩු වේ. කාණ්ඩයක පහළට කවච වැඩි වී අරය වැඩි වේ. ඉලෙක්ට්‍රෝන ගණන සමාන විට ප්‍රෝටෝන වැඩි අයනය කුඩාය.',
        ],
        example: '[Ne]3s²3p⁴ → S (3, 16, p)  •  O²⁻ > F⁻ > Na⁺ > Mg²⁺',
      },
      {
        code: '1.5',
        title: ['Ionization and electron gain', 'අයනීකරණය හා ඉලෙක්ට්‍රෝන ලබාගැනීම'],
        text: [
          'Ionization removes an electron from a gaseous species. A large successive jump signals removal from an inner shell. Al loses a higher 3p electron more easily than Mg loses 3s. Pair repulsion makes S easier to ionize than P. Electron gain energy concerns an isolated gas atom, electronegativity a bonded atom.',
          'වායුමය විශේෂයකින් ඉලෙක්ට්‍රෝනයක් ඉවත් කිරීම අයනීකරණයයි. අනුයාත ශක්තිවල විශාල පිම්ම අභ්‍යන්තර කවචයක් පෙන්වයි. Mg හි 3s ට වඩා Al හි 3p පහසුවෙන් ඉවත් වේ. යුගල විකර්ෂණය නිසා P ට වඩා S පහසුවෙන් අයනීකරණය වේ. ඉලෙක්ට්‍රෝන ලබාගැනීමේ ශක්තිය නිදහස් වායු පරමාණුවටත් විද්‍යුත් ඍණතාව බන්ධිත පරමාණුවටත් අදාළය.',
        ],
        example: 'X(g) → X⁺(g) + e⁻  •  Cl(g) + e⁻ → Cl⁻(g)  ΔH < 0',
      },
    ],
    question: [
      'Successive ionization energies are 738, 1451 and 7733 kJ mol⁻¹. Which main group fits?',
      'අනුයාත අයනීකරණ ශක්ති 738, 1451 හා 7733 kJ mol⁻¹ නම් කුමන ප්‍රධාන කාණ්ඩයට අයත් ද?',
    ],
    answer: [
      'Group 2. The third electron comes from an inner shell, so two were in the outer shell.',
      'දෙවන කාණ්ඩයයි. තෙවැන්න ඇතුළු කවචයෙන් ඉවත් වන නිසා පිටත කවචයේ දෙකක් තිබුණි.',
    ],
  },
  {
    number: 2,
    grade: 12,
    title: ['Structure and bonding', 'ව්‍යුහය හා බන්ධන'],
    topics: [
      {
        code: '2.1',
        title: ['Primary bonds', 'ප්‍රාථමික බන්ධන'],
        text: [
          'In an ionic lattice oppositely charged ions attract in all directions. In metals delocalized electrons bind positive cores and carry current. Covalent bonds share electron pairs. In a coordinate bond one donor supplies both electrons, as NH₃ does for H⁺.',
          'අයනික දැලිසක විරුද්ධ ආරෝපණ සියලු දිශාවලින් ආකර්ෂණය වේ. ලෝහවල විස්ථානගත ඉලෙක්ට්‍රෝන ධන අයන බැඳ ධාරාව ගෙන යයි. සහසංයුජ බන්ධනයේ ඉලෙක්ට්‍රෝන යුගල හවුල් වේ. දායක බන්ධනයක දෙකම එක් දායකයකින් ලැබේ.',
        ],
        example: 'NaCl(s) → NaCl(l)  •  H₃N ∶ + H⁺ → NH₄⁺',
      },
      {
        code: '2.1',
        title: ['Polarity and polarization', 'ධ්‍රැවීයතාව හා ධ්‍රැවණය'],
        text: [
          'The more electronegative end of a bond is partially negative. Add dipoles as vectors. Equal opposing C=O moments cancel in CO₂, whereas the bent arrangement in water gives a net moment. A small highly charged cation distorts a large anion most, increasing covalent character.',
          'වැඩි විද්‍යුත් ඍණතා අන්තය අර්ධ ඍණ වේ. ද්විධ්‍රැව ඝූර්ණ දෛශික ලෙස එකතු කරන්න. CO₂ හි ඒවා අවලංගු වුවත් කෝණික ජලයේ සම්ප්‍රයුක්තයක් ඇත. කුඩා අධි ආරෝපිත කැටායනයක් විශාල ඇනායනයක් ප්‍රබලව විකෘති කර සහසංයුජ ගුණය වැඩි කරයි.',
        ],
        example: 'Hᵟ⁺–Clᵟ⁻  •  μ(CO₂) = 0  •  μ(H₂O) ≠ 0  •  LiI > LiF (polarization)',
      },
      {
        code: '2.1',
        title: ['Predicting bulk properties', 'ද්‍රව්‍යවල ගුණ පුරෝකථනය'],
        text: [
          'When an ionic crystal is struck, a shift of layers places like charges together. Repulsion splits the crystal. Metal layers can slide while attraction to mobile electrons remains. Diamond needs strong bonds broken to melt. Molecular iodine melts more easily because only forces between molecules must be overcome.',
          'අයනික ස්ඵටිකයක ස්තර ලිස්සා ගිය විට සමාන ආරෝපණ ළං වී විකර්ෂණයෙන් ස්ඵටිකය බිඳේ. ලෝහයක ස්තර ලිස්සුවත් නිදහස් ඉලෙක්ට්‍රෝන සමඟ ආකර්ෂණය පවතී. දියමන්ති ද්‍රව කිරීමට ප්‍රබල බන්ධන බිඳිය යුතුය. අයඩින්වල අණු අතර බල පමණක් අභිබවා යා යුතු නිසා වඩා පහසුවෙන් ද්‍රව වේ.',
        ],
        example: 'C (diamond / දියමන්ති)  •  I₂(s) → I₂(l)',
      },
      {
        code: '2.2',
        title: ['Lewis structures and resonance', 'ලුවිස් ව්‍යුහ හා සම්ප්‍රයුක්තතාව'],
        text: [
          'Count valence electrons, adding for negative charge. Connect atoms, complete outer octets, then form multiple bonds as needed. Formal charge equals valence electrons minus nonbonding electrons minus half the bonding electrons. Move electrons alone between contributors. The three carbonate C–O bonds are equivalent.',
          'ඍණ ආරෝපණයට ඉලෙක්ට්‍රෝන එකතු කර සංයුජතා ඉලෙක්ට්‍රෝන ගණින්න. පරමාණු යා කර පිටත අෂ්ටක සපුරා අවශ්‍ය බහු බන්ධන සාදන්න. විධිමත් ආරෝපණයට සංයුජතා ගණනින් නිර්බන්ධන ඉලෙක්ට්‍රෝන හා බන්ධන ඉලෙක්ට්‍රෝනවලින් අඩක් අඩු කරන්න. දායක ව්‍යුහ අතර මාරු වන්නේ ඉලෙක්ට්‍රෝන පමණි. කාබනේට්හි C–O තුන සමානය.',
        ],
        example: 'CO₃²⁻ ∶ 4 + 3(6) + 2 = 24 e⁻  •  [⁻O–C(=O)–O⁻]²⁻  •  (2 + 1 + 1)/3 = 4/3',
      },
      {
        code: '2.2',
        title: ['Hybridization and overlap', 'මුහුම්කරණය හා අතිච්ඡාදනය'],
        text: [
          'End-on overlap gives a σ bond. Parallel unhybridized p orbitals overlap sideways to form π bonds. Count a multiple bond as one direction. Two, three and four directions around carbon correspond to sp, sp² and sp³. Rotation about a double bond would break π overlap.',
          'අක්ෂය දිගේ අතිච්ඡාදනයෙන් σ ද සමාන්තර මුහුම් නොවූ p කාක්ෂික පාර්ශ්විකව අතිච්ඡාදනයෙන් π ද සෑදේ. බහු බන්ධනය එක් දිශාවකි. කාබන් වටා දිශා දෙක, තුන හා හතරට sp, sp² හා sp³ අනුරූප වේ. ද්විත්ව බන්ධනය වටා භ්‍රමණය π අතිච්ඡාදනය බිඳියි.',
        ],
        example: 'H–C≡C–H ∶ 3σ + 2π  •  H₂C=CH₂ ∶ 5σ + π  •  CH₄ ∶ 4σ',
      },
      {
        code: '2.2',
        title: ['VSEPR shapes', 'ඉලෙක්ට්‍රෝන යුගල විකර්ෂණය හා හැඩ'],
        text: [
          'Arrange electron regions as far apart as possible. Two give linear, three trigonal planar and four tetrahedral geometry. Count lone pairs for geometry but omit them when naming molecular shape. Their stronger repulsion compresses bond angles in pyramidal ammonia and bent water.',
          'ඉලෙක්ට්‍රෝන කලාප උපරිම දුරින් තබන්න. දෙකට රේඛීය, තුනට ත්‍රිකෝණ තලීය හා හතරට චතුස්තලීය සැකැස්ම ලැබේ. හැඩය නම් කිරීමේදී එකසර යුගල නොගනී. ඒවායේ ප්‍රබල විකර්ෂණය නිසා පිරමීඩීය ඇමෝනියා හා කෝණික ජලයේ කෝණ අඩු වේ.',
        ],
        example: 'CO₂ 180°  •  BF₃ 120°  •  CH₄ 109.5°  •  NH₃ ≈ 107°  •  H₂O ≈ 104.5°',
      },
      {
        code: '2.2',
        title: ['Five and six regions', 'කලාප පහ හා හය'],
        text: [
          'In a trigonal bipyramid lone pairs prefer equatorial sites with fewer 90° contacts. Removing one, two or three visible atoms gives seesaw, T-shaped and linear molecules. In an octahedron two lone pairs sit opposite, giving square planar geometry.',
          'ත්‍රිකෝණ ද්විපිරමීඩයේ 90° සම්බන්ධතා අඩු සමක ස්ථාන එකසර යුගල ගනී. එවැනි යුගල එක, දෙක හා තුනට පිළිවෙළින් සීසෝ, T හා රේඛීය හැඩ ලැබේ. අෂ්ටතලයේ එකසර යුගල දෙක ප්‍රතිවිරුද්ධව පිහිටා සමචතුරස්‍ර තලීය හැඩය ලැබේ.',
        ],
        example: 'PCl₅ → SF₄ → ClF₃ → XeF₂  •  SF₆ → BrF₅ (AX₅E) → XeF₄',
      },
      {
        code: '2.2',
        title: ['Exceptions to the octet rule', 'අෂ්ටක නියමයේ ව්‍යතිරේක'],
        text: [
          'In BF₃ three bonding pairs leave only six electrons around boron. A fluoride ion donates a pair to complete the octet, changing the shape from trigonal planar to tetrahedral. NO has an odd number of electrons. In the usual Lewis structure of SF₆ the central sulphur is surrounded by six pairs.',
          'BF₃ හි බෝරෝන් වටා බන්ධන යුගල තුනෙන් ලැබෙන්නේ ඉලෙක්ට්‍රෝන හයකි. ෆ්ලුවොරයිඩ් අයනයෙන් යුගලයක් ලබා අෂ්ටකය සම්පූර්ණ කරන විට ත්‍රිකෝණාකාර තලීය හැඩය චතුස්තලීය වේ. NO හි මුළු ඉලෙක්ට්‍රෝන ගණන ඔත්තේය. SF₆ ලුවිස් ව්‍යුහයේ මධ්‍ය සල්ෆර් වටා යුගල හයකි.',
        ],
        example: 'BF₃ + F⁻ → BF₄⁻  •  120° → 109.5°',
      },
      {
        code: '2.3',
        title: ['Intermolecular forces', 'අන්තර් අණුක බල'],
        text: [
          'London dispersion acts between all particles and grows with polarizability. I₂ forms a molecular crystal. Permanent dipoles attract and can induce neighbours. Ions orient water dipoles or induce dipoles in nonpolar species. Hydrogen bonding involving N, O or F helps explain the open ice lattice and high boiling point of water.',
          'සියලු අංශු අතර ලන්ඩන් බල ඇති අතර ධ්‍රැවණශීලීතාව සමග වැඩි වේ. I₂ අණුක ස්ඵටිකයකි. ස්ථිර ද්විධ්‍රැව එකිනෙක ඇද අසල්වැසි අණු ප්‍රේරණය කරයි. අයන ජල ද්විධ්‍රැව දිශාගත කර නිර්ධ්‍රැවීය අණු ධ්‍රැවණය කරයි. N, O හෝ F සම්බන්ධ හයිඩ්‍රජන් බන්ධන අයිස්වල විවෘත දැලිස හා ජලයේ ඉහළ තාපාංකය පැහැදිලි කරයි.',
        ],
        example: 'O–H···O  •  Na⁺···OH₂  •  I₂···I₂',
      },
    ],
    question: [
      'Why can molten sodium chloride conduct electricity while solid sodium chloride cannot?',
      'ඝන NaCl මෙන් නොව ද්‍රව NaCl විදුලිය සන්නයනය කරන්නේ ඇයි?',
    ],
    answer: [
      'The ions already exist in the solid but are fixed at lattice sites. Melting frees them to migrate in an electric field.',
      'ඝනයේ අයන දැලිස් ස්ථානවල බැඳී ඇත. දියවීමෙන් ඒවාට විද්‍යුත් ක්ෂේත්‍රයක ගමන් කළ හැක.',
    ],
  },
  {
    number: 3,
    grade: 12,
    title: ['Chemical calculations', 'රසායනික ගණනය කිරීම්'],
    topics: [
      {
        code: '3.1',
        title: ['Oxidation numbers and names', 'ඔක්සිකරණ අංක හා නාම'],
        text: [
          'The sum of oxidation numbers equals the charge. Free elements have zero. Oxygen is usually −2 but −1 in peroxides. Hydrogen is +1 except in metal hydrides. Balance ion charges to write the formula. The Roman numeral in iron(III) sulfate specifies Fe³⁺.',
          'ඔක්සිකරණ අංක එකතුව ආරෝපණයයි. නිදහස් මූලද්‍රව්‍යවල එය ශූන්‍යය. O සාමාන්‍යයෙන් −2 වන අතර පෙරොක්සයිඩවල −1 යි. ලෝහ හයිඩ්‍රයිඩ හැර H +1 යි. සූත්‍රය සඳහා අයන ආරෝපණ තුලනය කරන්න. යකඩ(III) සල්ෆේට්හි රෝම අංකයෙන් Fe³⁺ දැක්වේ.',
        ],
        example: '2Fe³⁺ + 3SO₄²⁻ → Fe₂(SO₄)₃  •  MnO₄⁻ ∶ x − 8 = −1 → x = +7',
      },
      {
        code: '3.1',
        title: ['Mole and empirical formula', 'මවුලය හා ආනුභවික සූත්‍රය'],
        text: [
          'Divide each mass by molar mass, then divide all amounts by the smallest. Clear fractions to get the simplest ratio. A compound with 40.0% C, 6.7% H and 53.3% O gives CH₂O. At 180 g mol⁻¹ multiply all subscripts by six.',
          'එක් එක් ස්කන්ධය මවුලික ස්කන්ධයෙන් බෙදා සියල්ල කුඩාම මවුල ගණනින් බෙදන්න. භාග ඉවත් කර සරලම අනුපාතය ගන්න. C 40.0%, H 6.7%, O 53.3% සඳහා CH₂O ලැබේ. මවුලික ස්කන්ධය 180 නම් දර්ශක හයෙන් ගුණ කරන්න.',
        ],
        example: 'n = m/M = N/Nₐ  •  Nₐ ≈ 6.022 × 10²³ mol⁻¹  •  3.33 ∶ 6.7 ∶ 3.33 → CH₂O → C₆H₁₂O₆',
      },
      {
        code: '3.1',
        title: ['Composition and concentration', 'සංයුතිය හා සාන්ද්‍රණය'],
        text: [
          'A fraction uses the total mixture as denominator. Specify mass, volume or moles consistently. A 5% mass/volume solution has 5 g per 100 mL of solution. For molarity convert cm³ to dm³. Dilution conserves solute moles.',
          'භාගයක හරය මුළු මිශ්‍රණයේ ස්කන්ධය, පරිමාව හෝ මවුල ගණනයි. 5% ස්කන්ධ/පරිමා ද්‍රාවණයක 100 mL තුළ 5 g ඇත. මවුලිකතාවට cm³, dm³ බවට හරවන්න. තනුක කිරීමේදී ද්‍රාව්‍ය මවුල ගණන නියතයි.',
        ],
        example: 'xᵢ = nᵢ/Σn  •  c = n/V  •  c₁V₁ = c₂V₂  •  2.0 × 25.0/250 = 0.20 mol dm⁻³',
      },
      {
        code: '3.1',
        title: ['Avogadro constant and trace concentrations', 'ඇවගාඩ්‍රෝ නියතය හා අඩු සාන්ද්‍රණ'],
        text: [
          'A mole contains exactly 6.02214076 × 10²³ specified entities. Identify atoms, molecules or ions first. One mole of O₂ contains two moles of O atoms. A mass fraction multiplied by a million gives parts per million (ppm). A sample with 6.0 mg solute in 2.0 kg solution contains 3.0 ppm by mass. This is 3.0 mg per litre only if the density is 1.0 kg per litre.',
          'මවුලයක නියමිත අංශු 6.02214076 × 10²³ක් ඇත. ගණින්නේ පරමාණුද අණුද අයනද හඳුනාගන්න. O₂ මවුලයක O පරමාණු මවුල දෙකකි. ස්කන්ධ භාගය මිලියනයෙන් ගුණ කළ විට මිලියනයකට කොටස් ලැබේ. ද්‍රාවණ කිලෝග්‍රෑම් 2.0ක ද්‍රාව්‍ය මිලිග්‍රෑම් 6.0ක් තිබේ නම් ස්කන්ධය අනුව 3.0 ppm වේ. එය ලීටරයකට මිලිග්‍රෑම් 3.0ක් වන්නේ ඝනත්වය ලීටරයකට කිලෝග්‍රෑම් 1.0ක් නම් පමණි.',
        ],
        example: '6.0 mg / 2.0 kg = 3.0 mg kg⁻¹ = 3.0 ppm',
      },
      {
        code: '3.2',
        title: ['Redox half-equations', 'රෙඩොක්ස් අර්ධ සමීකරණ'],
        text: [
          'Oxidation loses electrons. Reduction gains them. In acidic solution balance other atoms, O with H₂O, H with H⁺ and charge with electrons. Equalize electrons before adding. In base add OH⁻ to both sides to cancel H⁺ as water. Check charge and atoms separately.',
          'ඔක්සිකරණයේදී ඉලෙක්ට්‍රෝන පිට වේ. ඔක්සිහරණයේදී ලැබේ. ආම්ලික මාධ්‍යයේ අනෙක් පරමාණු තුලනය කර O සඳහා ජලයත් H සඳහා H⁺ ත් ආරෝපණයට ඉලෙක්ට්‍රෝනත් යොදන්න. ඉලෙක්ට්‍රෝන සම කර එකතු කරන්න. භාස්මික විට දෙපසට OH⁻ යොදා H⁺ ජලය කරන්න.',
        ],
        example: 'MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O  •  5Fe²⁺ → 5Fe³⁺ + 5e⁻',
      },
      {
        code: '3.2',
        title: ['Balancing reactions', 'ප්‍රතික්‍රියා තුලනය'],
        text: [
          'For combustion balance C, H then O by changing coefficients only. For nuclear equations conserve mass numbers and charges independently. Alpha emission lowers mass number by four and atomic number by two.',
          'දහනය සඳහා සංගුණක පමණක් වෙනස් කර C, H හා O අනුපිළිවෙළින් තුලනය කරන්න. න්‍යෂ්ටික සමීකරණවල ස්කන්ධ ක්‍රමාංක හා ආරෝපණ වෙන වෙනම සංස්ථිතික වේ. ඇල්ෆා විමෝචනයෙන් A හතරකින් හා Z දෙකකින් අඩු වේ.',
        ],
        example: 'C₃H₈ + 5O₂ → 3CO₂ + 4H₂O  •  ²³⁸₉₂U → ²³⁴₉₀Th + ⁴₂He',
      },
      {
        code: '3.3',
        title: ['Limiting reactant and yield', 'සීමාකාරී ප්‍රතික්‍රියකය හා අස්වැන්න'],
        text: [
          'Divide each amount by its equation coefficient. The smallest sets the reaction extent. With 2 mol nitrogen and 3 mol hydrogen, hydrogen limits production to 2 mol ammonia. A measured 1.6 mol is an 80% yield.',
          'එක් එක් මවුල ගණන සංගුණකයෙන් බෙදන්න. කුඩාම අගයෙන් ප්‍රතික්‍රියා ප්‍රමාණය තීරණය වේ. නයිට්‍රජන් මවුල 2 හා හයිඩ්‍රජන් මවුල 3 විට හයිඩ්‍රජන් සීමාකාරී බැවින් උපරිම ඇමෝනියා මවුල 2 කි. ලැබුණේ 1.6 නම් අස්වැන්න 80% යි.',
        ],
        example: 'N₂ + 3H₂ → 2NH₃  •  min(2/1, 3/3) = 1  •  1.6/2 × 100% = 80%',
      },
      {
        code: '3.3',
        title: ['Standard sodium carbonate solution', 'සම්මත සෝඩියම් කාබනේට් ද්‍රාවණය'],
        text: [
          'For 250.0 cm³ of 0.1000 mol dm⁻³ solution weigh dry anhydrous Na₂CO₃. Dissolve and transfer all washings to a volumetric flask. At eye level bring the lower meniscus to the mark and mix by inversion. Water added is less than final volume.',
          '250.0 cm³ ක 0.1000 mol dm⁻³ ද්‍රාවණයක් සඳහා වියළි නිර්ජල Na₂CO₃ කිරන්න. දියකර සේදුම් ජලය ද සමග පරිමාමිතික ප්ලාස්කුවට මාරු කරන්න. ඇස් මට්ටමේදී පහළ වක්‍රය ලකුණට ගෙන උඩුයටිකුරු කර මිශ්‍ර කරන්න. එක් කළ ජලය අවසාන පරිමාවට වඩා අඩුය.',
        ],
        example: 'm = cVM = 0.1000 × 0.2500 × 106.0 = 2.650 g',
      },
      {
        code: '3.3',
        title: ['From burette readings to concentration', 'බියුරෙට්ටු පාඨාංකවලින් සාන්ද්‍රණය'],
        text: [
          'A pipette delivers 25.00 cm³ of NaOH of unknown concentration. A burette containing 0.1000 mol dm⁻³ HCl reads 0.35 initially and 19.95 cm³ at the endpoint. Subtract the initial reading. At equivalence the moles are equal here because the reaction is 1 to 1. Average concordant titres, excluding the rough trial.',
          'පිපෙට්ටුවෙන් සාන්ද්‍රණය නොදන්නා NaOH 25.00 cm³ ගනී. 0.1000 mol dm⁻³ HCl සහිත බියුරෙට්ටුවේ ආරම්භක හා අන්ත ලක්ෂ්‍ය පාඨාංක 0.35 හා 19.95 cm³ වේ. වෙනස ගන්න. ප්‍රතික්‍රියාවේ අනුපාතය 1ට 1 බැවින් තුල්‍යතා ලක්ෂ්‍යයේදී මවුල ගණන් සමානය. දළ පාඨාංකය හැර එකිනෙකට ආසන්න අගයන්වල සාමාන්‍යය ගන්න.',
        ],
        example: 'HCl + NaOH → NaCl + H₂O  •  0.1000 × (19.95 − 0.35)/25.00 = 0.07840 mol dm⁻³',
      },
    ],
    question: [
      'How many chloride ions are in 25.0 cm³ of 0.200 mol dm⁻³ CaCl₂?',
      '0.200 mol dm⁻³ CaCl₂ ද්‍රාවණයෙන් 25.0 cm³ ක ක්ලෝරයිඩ අයන කීයක් තිබේද?',
    ],
    answer: [
      '0.0250 × 0.200 gives 0.00500 mol CaCl₂. Double this for chloride, then multiply by Nₐ to get 6.02 × 10²¹ ions.',
      'CaCl₂ මවුල 0.0250 × 0.200 = 0.00500 යි. ක්ලෝරයිඩ සඳහා දෙගුණ කර Nₐ න් ගුණ කළ විට අයන 6.02 × 10²¹ කි.',
    ],
  },
  {
    number: 4,
    grade: 12,
    title: ['Gaseous state of matter', 'පදාර්ථයේ වායු අවස්ථාව'],
    topics: [
      {
        code: '4.1',
        title: ['Particles in three states', 'අවස්ථා තුනේ අංශු'],
        text: [
          'Solid particles vibrate around fixed sites. Liquid particles stay close but exchange neighbours. Widely separated gas particles fill a container. Large gaps explain the low density and high compressibility of gases.',
          'ඝන අංශු නියත ස්ථාන වටා කම්පනය වේ. ද්‍රව අංශු ළඟින් සිටියත් අසල්වැසියන් වෙනස් වේ. දුරින් ඇති වායු අංශු බඳුන පුරවයි. විශාල හිඩැස් නිසා වායුවක ඝනත්වය අඩු හා සම්පීඩ්‍යතාව වැඩිය.',
        ],
        example: 'ρ = m/V  •  H₂O(s) ⇌ H₂O(l) ⇌ H₂O(g)',
      },
      {
        code: '4.2',
        title: ['Ideal gas laws', 'පරිපූර්ණ වායු නියම'],
        text: [
          'Use absolute pressure and kelvin. At fixed amount Boyle gives constant pV at fixed T and Charles constant V/T at fixed p. Avogadro relates volume to moles at fixed p,T. With R = 8.314 use Pa with m³ or kPa with dm³.',
          'නිරපේක්ෂ පීඩනය හා කෙල්වින් යොදන්න. නියත මවුල ගණනකට බොයිල් අනුව නියත T හි pV ද චාල්ස් අනුව නියත p හි V/T ද නියතයි. ඇවගාඩ්‍රෝ අනුව නියත p,T හි පරිමාව මවුල ගණනට සමානුපාතිකය. Pa සමග m³ හෝ kPa සමග dm³ යොදන්න.',
        ],
        example: 'pV = nRT  •  T/K = t/°C + 273.15  •  Vₘ = RT/p = 8.314 × 298/100 = 24.8 dm³ mol⁻¹',
      },
      {
        code: '4.2',
        title: ['Finding a gas molar mass', 'වායුවක මවුලික ස්කන්ධය සෙවීම'],
        text: [
          'Substitute mass divided by molar mass for n in the ideal gas equation. A gas with density 1.80 g dm⁻³ at 100 kPa and 298 K has a molar mass near 44.6 g mol⁻¹. At equal temperature and pressure the ratio of gas densities equals the ratio of molar masses in the ideal limit.',
          'පරිපූර්ණ වායු සමීකරණයේ n වෙනුවට ස්කන්ධය මවුලික ස්කන්ධයෙන් බෙදූ අගය යොදන්න. 100 kPa හා 298 K දී ඝනත්වය 1.80 g dm⁻³ වන වායුවක මවුලික ස්කන්ධය 44.6 g mol⁻¹ පමණ වේ. එකම උෂ්ණත්වය හා පීඩනය යටතේ පරිපූර්ණ වායු දෙකක ඝනත්ව අනුපාතය මවුලික ස්කන්ධ අනුපාතයට සමානය.',
        ],
        example: 'M = ρRT/p  •  1.80 × 8.314 × 298 / 100 = 44.6 g mol⁻¹',
      },
      {
        code: '4.3',
        title: ['Kinetic theory and speed distribution', 'චාලක වාදය හා වේග ව්‍යාප්තිය'],
        text: [
          'Ideal particles have negligible volume and elastic collisions. Wall impacts produce pressure. Mean translational energy depends only on T. At higher T the Maxwell–Boltzmann speed peak moves right and falls while area stays fixed. Lighter molecules move faster at equal T.',
          'පරිපූර්ණ අංශුවල පරිමාව නොගිණිය හැකි අතර ගැටුම් ප්‍රත්‍යාස්ථය. බිත්ති ගැටුම් පීඩනය ඇති කරයි. මධ්‍යන්‍ය පරිවර්තන චාලක ශක්තිය T මත පමණක් රඳයි. T වැඩි කළ විට මැක්ස්වෙල් බෝල්ට්ස්මාන් වක්‍රයේ මුදුන දකුණට හා පහළට යයි. වර්ගඵලය නොවෙනස්ය. එකම T හි සැහැල්ලු අණු වේගවත්ය.',
        ],
        example: 'p = ρ⟨v²⟩/3  •  vᵣₘₛ = √(3RT/M)  •  M ∶ kg mol⁻¹  •  v(H₂)/v(O₂) ≈ 4',
      },
      {
        code: '4.4',
        title: ['Dalton and gas collection', 'ඩෝල්ටන් නියමය හා වායු එකතු කිරීම'],
        text: [
          'Partial pressures of nonreacting ideal gases add. For gas collected over water with levels equal subtract water vapour pressure. Magnesium produces one mole of H₂ per mole of metal. Use dry pressure to find the amount and divide metal mass by it.',
          'ප්‍රතික්‍රියා නොකරන පරිපූර්ණ වායුවල ආංශික පීඩන එකතු වේ. ජලය මත එකතු කළ විට ජල මට්ටම් සම කර ජල වාෂ්ප පීඩනය අඩු කරන්න. Mg මවුලයකට H₂ මවුලයක් ලැබේ. වියළි පීඩනයෙන් මවුල ගණන සොයා ලෝහ ස්කන්ධය එයින් බෙදන්න.',
        ],
        example: 'pᵢ = xᵢp  •  p(H₂) = 101.3 − 3.2 = 98.1 kPa  •  M(Mg) = mRT/(p(H₂)V)',
      },
      {
        code: '4.5',
        title: ['Real gases', 'තාත්වික වායු'],
        text: [
          'At low pressure and high temperature gases approach ideal behaviour. Attractions can make Z less than one. Excluded volume dominates at very high pressure. In the van der Waals equation a corrects attraction and b volume. Above the critical temperature pressure alone cannot liquefy the gas.',
          'අඩු පීඩන හා ඉහළ උෂ්ණත්වවල වායු පරිපූර්ණ හැසිරීමට ළඟා වේ. ආකර්ෂණ නිසා Z එකට අඩු විය හැක. අධි පීඩනයේදී අංශු පරිමාව වැදගත්ය. වාන් ඩ වාල්ස් සමීකරණයේ a ආකර්ෂණයත් b පරිමාවත් නිවැරදි කරයි. අවධි උෂ්ණත්වයට ඉහළදී පීඩනයෙන් පමණක් ද්‍රව කළ නොහැක.',
        ],
        example: 'Z = pV/(nRT)  •  (p + an²/V²)(V − nb) = nRT',
      },
    ],
    question: [
      'A sealed rigid vessel heats from 300 to 450 K at initial pressure 80 kPa. Find the final ideal pressure.',
      'සංවෘත දෘඪ භාජනයක වායුව 300 සිට 450 K දක්වා රත් කරයි. මුල් පීඩනය 80 kPa නම් අවසාන පීඩනය කීයද?',
    ],
    answer: [
      'At constant n and V, p/T is constant. Therefore 80 × 450/300 = 120 kPa.',
      'n හා V නියත නිසා p/T නියතයි. එබැවින් 80 × 450/300 = 120 kPa.',
    ],
  },
  {
    number: 5,
    grade: 12,
    title: ['Energetics', 'ශක්ති විද්‍යාව'],
    topics: [
      {
        code: '5.1',
        title: ['System and surroundings', 'පද්ධතිය හා පරිසරය'],
        text: [
          'The boundary separates what we study from the surroundings. An open system exchanges matter and energy, a closed one only energy, an isolated one neither. Mass and enthalpy are extensive. Temperature and pressure are intensive. Specify the phase and temperature at standard pressure of 1 bar.',
          'සීමාවෙන් පද්ධතිය හා පරිසරය වෙන් වේ. විවෘත පද්ධතියක් ද්‍රව්‍ය හා ශක්තිය ද සංවෘත එකක් ශක්තිය පමණක් ද හුවමාරු කරයි. ඒකලිත එකක දෙකම නැත. ස්කන්ධය හා එන්තැල්පිය ප්‍රමාණය මත රඳයි. උෂ්ණත්වය හා පීඩනය එසේ නොවේ. සම්මත පීඩනයේදී කලාපය හා උෂ්ණත්වය දක්වන්න.',
        ],
        example: 'H = U + pV  •  ΔH = H(final) − H(initial)  •  p° = 10⁵ Pa',
      },
      {
        code: '5.1',
        title: ['Heat, work and sign conventions', 'තාපය, කාර්යය හා ලකුණු සම්මුතිය'],
        text: [
          'Internal energy and enthalpy are state functions. Heat and work depend on the path. If a gas absorbs 500 J and does 120 J of expansion work, its internal energy rises by 380 J. At constant pressure with only expansion work an endothermic change has positive ΔH, an exothermic one negative ΔH.',
          'අභ්‍යන්තර ශක්තිය හා එන්තැල්පිය අවස්ථා ශ්‍රිත වේ. තාපය හා කාර්යය මාර්ගය අනුව වෙනස් වේ. වායුවක් 500 J අවශෝෂණය කර ප්‍රසාරණයේදී 120 J කාර්යයක් කළහොත් අභ්‍යන්තර ශක්තිය 380 Jකින් ඉහළ යයි. නියත පීඩනයේ ප්‍රසාරණ කාර්යය පමණක් ඇති විට තාප අවශෝෂක වෙනසකට ΔH ධන වන අතර තාපදායක වෙනසකට ඍණ වේ.',
        ],
        example: 'ΔU = q + w  •  w = −pₑₓₜΔV  •  500 J − 120 J = 380 J',
      },
      {
        code: '5.2',
        title: ['Calorimetry and neutralization', 'කැලරිමිතිය හා උදාසීන කිරීම'],
        text: [
          'At constant pressure with only expansion work, heat entering the system equals ΔH. If 100 g of solution warms by 6.8 K as 0.050 mol water forms, the solution absorbs 2842 J. Neglecting losses the reaction releases this heat. Weak acid ionization also affects the result.',
          'නියත පීඩනයේ ප්‍රසාරණ කාර්යය පමණක් ඇති විට පද්ධතියට ලැබෙන තාපය ΔH වේ. ජල මවුල 0.050 සෑදී ද්‍රාවණය 100 g ක උෂ්ණත්වය 6.8 K වැඩි වුණොත් ද්‍රාවණය 2842 J උරා ගනී. හානි නොසලකා එය ප්‍රතික්‍රියාවෙන් පිට වේ. දුබල අම්ල අයනීකරණය ද අගයට බලපායි.',
        ],
        example: 'q = mcΔT = 100 × 4.18 × 6.8 J  •  ΔH = −2.842/0.050 = −56.8 kJ mol⁻¹',
      },
      {
        code: '5.2',
        title: ['Hess law and formation', 'හෙස් නියමය හා උත්පාදනය'],
        text: [
          'Formation enthalpy refers to one mole made from elements in reference states. Combustion enthalpy refers to complete burning of one mole. Enthalpy depends only on end states. Reverse a step to reverse its sign and scale ΔH with the coefficients. For methane combustion subtract the formation sum for reactants from that for products.',
          'උත්පාදන එන්තැල්පිය යොමු අවස්ථාවල මූලද්‍රව්‍යවලින් මවුලයක් සෑදීමට අදාළය. දහන එන්තැල්පිය මවුලයක පූර්ණ දහනයට අදාළය. මාර්ගය වෙනස් වුවත් මුළු වෙනස සමානයි. පියවර හරවන විට ලකුණත් සංගුණක වෙනස් කරන විට අගයත් වෙනස් කරන්න. ඵලවල එකතුවෙන් ප්‍රතික්‍රියකවල එකතුව අඩු කරන්න.',
        ],
        example: 'CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(l)  •  ΔH° ≈ −394 + 2(−286) − (−75) = −891 kJ mol⁻¹',
      },
      {
        code: '5.2',
        title: ['Mean bond enthalpy', 'මධ්‍යන්‍ය බන්ධන එන්තැල්පිය'],
        text: [
          'Breaking gaseous bonds requires energy. Forming them releases energy. Subtract the sum for bonds formed from that for bonds broken. Mean values average different molecules, so the prediction is approximate. Account separately for phase changes.',
          'වායුමය බන්ධන බිඳීමට ශක්තිය අවශ්‍යයි. සෑදීමේදී ශක්තිය පිට වේ. බිඳෙන බන්ධනවල එකතුවෙන් සෑදෙන ඒවායේ එකතුව අඩු කරන්න. විවිධ අණුවල මධ්‍යන්‍ය අගයන් නිසා පිළිතුර ආසන්නයි. අවස්ථා වෙනස්වීම් වෙනම සලකන්න.',
        ],
        example: 'H₂(g) + Cl₂(g) → 2HCl(g)  •  436 + 243 − 2(431) = −183 kJ mol⁻¹',
      },
      {
        code: '5.3',
        title: ['Born–Haber cycle', 'බෝන් හේබර් චක්‍රය'],
        text: [
          'To model NaCl formation, sublime sodium and split half a mole of chlorine. Ionize Na, add an electron to Cl, then form the solid lattice from gaseous ions. Solve for the missing step. Lattice dissociation has the opposite sign to formation. Dissolving combines dissociation and hydration of each ion.',
          'NaCl සෑදීමට Na ඌර්ධවපාතනය කර Cl₂ මවුල භාගයක් විඝටනය කරන්න. Na අයනීකරණය කර Cl ට ඉලෙක්ට්‍රෝනයක් දී වායුමය අයනවලින් දැලිස සාදන්න. දැලිස බිඳීමට විරුද්ධ ලකුණ ලැබේ. දියවීමට දැලිස බිඳීම හා අයන සජලනය එකතු වේ.',
        ],
        example: '−411 = 108 + 121 + 496 − 349 + ΔH(lattice)  •  ΔH(lattice) ≈ −787 kJ mol⁻¹',
      },
      {
        code: '5.3',
        title: ['Hydration and solution enthalpy', 'සජලන හා ද්‍රාවණ එන්තැල්පිය'],
        text: [
          'Imagine separating solid KCl into gaseous ions, then surrounding each ion with water. Lattice dissociation costs energy. Hydration releases it, more strongly for small highly charged ions. Suppose these steps have enthalpies +715, −322 and −381 kJ mol⁻¹. The positive sum predicts cooling on dissolution in an insulated cup.',
          'ඝන KCl වායුමය අයනවලට වෙන් කර ඒවා ජල අණුවලින් වට වේ යැයි සිතන්න. දැලිස බිඳීමට ශක්තිය අවශ්‍යය. සජලනයේදී ශක්තිය නිදහස් වේ. කුඩා හා වැඩි ආරෝපණ සහිත අයනවල එම අගය වැඩිය. පියවර තුනේ එන්තැල්පි +715, −322 හා −381 kJ mol⁻¹ නම් එකතුව ධන බැවින් පරිවරණය කළ බඳුනක දිය වන විට සිසිල් වේ.',
        ],
        example: 'KCl(s) → K⁺(aq) + Cl⁻(aq)  •  ΔH = 715 − 322 − 381 = +12 kJ mol⁻¹',
      },
      {
        code: '5.4',
        title: ['Entropy and Gibbs energy', 'එන්ට්‍රොපිය හා ගිබ්ස් ශක්තිය'],
        text: [
          'More accessible microscopic arrangements usually mean higher entropy. Melting and vaporization increase it. Subtract coefficient-weighted reactant entropies from product entropies. At fixed T,p negative ΔG favours the forward change, zero means equilibrium. This does not predict speed. Convert J to kJ before substitution.',
          'ලබාගත හැකි ක්ෂුද්‍ර සැකසුම් වැඩි වන විට සාමාන්‍යයෙන් එන්ට්‍රොපිය වැඩි වේ. විලයනය හා වාෂ්පීකරණය එය වැඩි කරයි. ඵලවල සංගුණක සහිත එකතුවෙන් ප්‍රතික්‍රියකවල එකතුව අඩු කරන්න. නියත T,p හි ΔG ඍණ නම් ඉදිරි වෙනස ස්වයංසිද්ධයි. ශූන්‍ය නම් සමතුලිතයි. වේගය ඉන් නොකියවේ. J, kJ කරන්න.',
        ],
        example: 'ΔG = ΔH − TΔS  •  ΔG° = ΔH° − TΔS°',
      },
    ],
    question: [
      'For ΔH = +40 kJ mol⁻¹ and ΔS = +100 J mol⁻¹ K⁻¹, when is ΔG negative if both are constant?',
      'ΔH = +40 kJ mol⁻¹ හා ΔS = +100 J mol⁻¹ K⁻¹ නියත නම් ΔG ඍණ වන්නේ කවදාද?',
    ],
    answer: [
      '40 − 0.100T < 0 above 400 K. At 400 K the two terms cancel.',
      '40 − 0.100T < 0 වීමට T අගය 400 K ට වැඩි විය යුතුය. 400 K හි පද දෙක අවලංගු වේ.',
    ],
  },
  {
    number: 6,
    grade: 12,
    title: ['Chemistry of s, p and d blocks', 's, p හා d ගොනුවල රසායනය'],
    topics: [
      {
        code: '6.1',
        title: ['Reactive metals', 'සක්‍රිය ලෝහ'],
        text: [
          'Na and K occur as salts. Dolomite contains Mg and Ca. These reducing metals lose outer electrons. Na reacts with cold water, Mg faster with steam. Mg gives nitride with N₂ and oxide with O₂. Group 1 hydrides contain H⁻. With excess oxygen Li favours oxide, Na peroxide and K superoxide.',
          'Na හා K ලවණ ලෙසත් Mg හා Ca ඩොලමයිට්හිත් හමුවේ. මේ ඔක්සිහාරක ලෝහ බාහිර ඉලෙක්ට්‍රෝන දෙයි. Na සිසිල් ජලය සමගත් Mg වඩා වේගයෙන් හුමාලය සමගත් ක්‍රියා කරයි. Mg නයිට්‍රයිඩ හා ඔක්සයිඩ සාදයි. පළමු කාණ්ඩයේ හයිඩ්‍රයිඩවල H⁻ ඇත. වැඩිපුර ඔක්සිජන් සමග Li ඔක්සයිඩයත් Na පෙරොක්සයිඩයත් K සුපර්ඔක්සයිඩයත් සාදයි.',
        ],
        example: '2Na + 2H₂O → 2NaOH + H₂  •  Mg + H₂O(g) → MgO + H₂  •  3Mg + N₂ → Mg₃N₂',
      },
      {
        code: '6.1',
        title: ['Flame colours', 'දැල්ලේ වර්ණ'],
        text: [
          'Heated atoms emit characteristic wavelengths as excited electrons return to lower levels. Lithium gives crimson, sodium yellow, potassium lilac, calcium brick red, strontium scarlet and barium apple green. A strong sodium signal can mask potassium.',
          'උත්තේජිත ඉලෙක්ට්‍රෝන පහළ මට්ටම්වලට එන විට ලාක්ෂණික ආලෝකය පිට වේ. ලිතියම් තද රතු, සෝඩියම් කහ, පොටෑසියම් ලා දම්, කැල්සියම් ගඩොල් රතු, ස්ට්‍රොන්ටියම් දීප්තිමත් රතු හා බේරියම් ඇපල් කොළ වේ. Na කහ පැහැයෙන් K පැහැය වැසිය හැක.',
        ],
        example: 'Na ∶ λ ≈ 589 nm',
      },
      {
        code: '6.2',
        title: ['Aluminium and carbon', 'ඇලුමිනියම් හා කාබන්'],
        text: [
          'Amphoteric aluminium oxide reacts with both acids and strong bases. Electron-deficient AlCl₃ can dimerize using chloride bridges. Diamond has four neighbours per carbon. In graphite each has three and a delocalized electron. Silica contains linked SiO₄ tetrahedra. Molecular CO₂ is acidic, CO neutral and reducing.',
          'උභයගුණී ඇලුමිනියම් ඔක්සයිඩය අම්ල හා ප්‍රබල භස්ම සමග ක්‍රියා කරයි. ඉලෙක්ට්‍රෝන ඌන AlCl₃ ක්ලෝරයිඩ පාලම් මගින් ද්විඅණු සාදයි. දියමන්තිවල C ට අසල්වැසියන් හතරකි. මිනිරන්වල තුනක් හා විස්ථානගත ඉලෙක්ට්‍රෝනයක් ඇත. සිලිකාවල SiO₄ චතුස්තල බැඳී ඇත. CO₂ ආම්ලිකයි. CO උදාසීන ඔක්සිහාරකයකි.',
        ],
        example: 'Al₂O₃ + 2OH⁻ + 3H₂O → 2[Al(OH)₄]⁻  •  2AlCl₃ ⇌ Al₂Cl₆',
      },
      {
        code: '6.2',
        title: ['Nitrogen and ammonia', 'නයිට්‍රජන් හා ඇමෝනියා'],
        text: [
          'The strong triple bond makes atmospheric N₂ slow to react. Magnesium nitride releases ammonia with water, evidence of nitrogen in air. NH₃ accepts H⁺ and reduces CuO. N has oxidation states −3 in NH₃, +2 in NO, +3 in HNO₂, +4 in brown NO₂ and +5 in HNO₃.',
          'ප්‍රබල ත්‍රිත්ව බන්ධනය නිසා වායුගෝලීය N₂ සෙමින් ක්‍රියා කරයි. මැග්නීසියම් නයිට්‍රයිඩය ජලය සමග ඇමෝනියා දීම වාතයේ නයිට්‍රජන් ඇති බවට සාක්ෂියකි. NH₃ ප්‍රෝටෝන පිළිගෙන CuO ඔක්සිහරණය කරයි. NH₃, NO, HNO₂, දුඹුරු NO₂ හා HNO₃ හි N පිළිවෙළින් −3, +2, +3, +4 හා +5 වේ.',
        ],
        example: 'Mg₃N₂ + 6H₂O → 3Mg(OH)₂ + 2NH₃  •  2NH₃ + 3CuO → N₂ + 3Cu + 3H₂O',
      },
      {
        code: '6.2',
        title: ['Oxygen and sulphur', 'ඔක්සිජන් හා සල්ෆර්'],
        text: [
          'O₂ and ozone are allotropes. Water can donate or accept H⁺. In peroxide O is −1 and may be oxidized or reduced. Sulphur in H₂S, SO₂ and H₂SO₄ is −2, +4 and +6. Thus SO₂ can both reduce stronger oxidants and oxidize H₂S to sulphur.',
          'O₂ හා ඕසෝන් බහුරූපී වේ. ජලයට H⁺ දීමට හෝ ගැනීමට හැක. පෙරොක්සයිඩයේ O අංකය −1 නිසා ඔක්සිකරණය හෝ ඔක්සිහරණය විය හැක. H₂S, SO₂ හා H₂SO₄ හි S අංක −2, +4 හා +6 යි. SO₂ ප්‍රබල ඔක්සිකාරක ඔක්සිහරණය කරන අතර H₂S සල්ෆර් දක්වා ඔක්සිකරණය කරයි.',
        ],
        example: '2H₂O₂ → 2H₂O + O₂  •  2H₂S + SO₂ → 3S + 2H₂O',
      },
      {
        code: '6.2',
        title: ['Halogen displacement', 'හැලජන විස්ථාපනය'],
        text: [
          'Oxidizing power decreases down the group, so chlorine displaces bromine from bromide. Cl₂ disproportionates to chloride and hypochlorite in cold dilute alkali, to chloride and chlorate in hot concentrated alkali. HF is weak because H–F is very strong. Noble gases have closed shells but Xe forms fluorides.',
          'කාණ්ඩය පහළට ඔක්සිකාරක බලය අඩු බැවින් ක්ලෝරීන් බ්‍රෝමයිඩයෙන් බ්‍රෝමීන් විස්ථාපනය කරයි. සිසිල් තනුක ක්ෂාරයේ Cl₂ ක්ලෝරයිඩ හා හයිපොක්ලෝරයිට් ද උණු සාන්ද්‍ර ක්ෂාරයේ ක්ලෝරයිඩ හා ක්ලෝරේට් ද දෙයි. H–F ප්‍රබල බැවින් HF දුබල අම්ලයකි. උච්ච වායුවල කවච සම්පූර්ණ වුවත් Xe ෆ්ලුවොරයිඩ සාදයි.',
        ],
        example: 'Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂  •  Cl₂ + 2OH⁻ → Cl⁻ + ClO⁻ + H₂O  •  3ClO⁻ → 2Cl⁻ + ClO₃⁻',
      },
      {
        code: '6.2',
        title: ['Identifying anions', 'ඇනායන හඳුනාගැනීම'],
        text: [
          'With nitric acid and silver nitrate, chloride gives white, bromide cream and iodide yellow precipitates. Silver chloride dissolves in dilute ammonia, bromide needs concentrated ammonia, iodide remains. Acidified barium ions give white BaSO₄ with sulfate. Carbonate releases CO₂ which turns limewater milky.',
          'නයිට්‍රික් අම්ලය හා සිල්වර් නයිට්‍රේට් සමග ක්ලෝරයිඩ සුදු, බ්‍රෝමයිඩ ක්‍රීම් හා අයඩයිඩ කහ අවක්ෂේප දෙයි. තනුක ඇමෝනියාවල AgCl ද සාන්ද්‍ර ඇමෝනියාවල AgBr ද දිය වේ. AgI ඉතිරි වේ. ආම්ලික Ba²⁺ සමග සල්ෆේට් සුදු BaSO₄ දෙයි. කාබනේට්වලින් ලැබෙන CO₂ හුණු දිය කිරි පැහැ කරයි.',
        ],
        example: 'Ag⁺ + Cl⁻ → AgCl(s)  •  Ba²⁺ + SO₄²⁻ → BaSO₄(s)  •  Ca(OH)₂ + CO₂ → CaCO₃ + H₂O',
      },
      {
        code: '6.2',
        title: ['Iodometric titration', 'අයඩොමිතික අනුමාපනය'],
        text: [
          'In acid one mole of iodate liberates three moles of iodine from excess iodide. Each consumes two moles of thiosulfate. Starch near the endpoint turns the remaining iodine blue. Loss of blue marks the endpoint. Use the 1 to 6 ratio to standardize thiosulfate.',
          'ආම්ලිකව අතිරික්ත අයඩයිඩයෙන් අයඩේට් මවුලයක් අයඩීන් මවුල තුනක් නිදහස් කරයි. එකකට තයෝසල්ෆේට් මවුල දෙකක් වැය වේ. අවසාන ලක්ෂ්‍යය අසල පිෂ්ටය සමග ඉතිරි අයඩීන් නිල් වේ. නිල් පැහැය නැති වන විට නිම වේ. ප්‍රමිතිකරණයට 1 ට 6 අනුපාතය යොදන්න.',
        ],
        example: 'IO₃⁻ + 5I⁻ + 6H⁺ → 3I₂ + 3H₂O  •  I₂ + 2S₂O₃²⁻ → 2I⁻ + S₄O₆²⁻',
      },
      {
        code: '6.2',
        title: ['Oxoacids and their salts', 'ඔක්සෝ අම්ල හා ඒවායේ ලවණ'],
        text: [
          'Carbonic acid can lose two protons in stages, giving hydrogencarbonate and carbonate. Nitrous and nitric acids each have one O–H group. Their salts are nitrites and nitrates. Deprotonation leaves nitrogen at the same oxidation number. Nitrite turning into nitrate is oxidation.',
          'කාබොනික් අම්ලයෙන් පියවර දෙකකදී ප්‍රෝටෝන දෙකක් ඉවත් වී හයිඩ්‍රජන්කාබනේට් හා කාබනේට් සෑදේ. නයිට්‍රස් හා නයිට්‍රික් අම්ලවල එක් O–H කාණ්ඩය බැගින් ඇත. ඒවායේ ලවණ නයිට්‍රයිට් හා නයිට්‍රේට් වේ. ප්‍රෝටෝනයක් ඉවත් වීමෙන් නයිට්‍රජන්හි ඔක්සිකරණ අංකය වෙනස් නොවේ. නයිට්‍රයිට් නයිට්‍රේට් වීම ඔක්සිකරණයකි.',
        ],
        example: 'H₂CO₃ ⇌ H⁺ + HCO₃⁻  •  HCO₃⁻ ⇌ H⁺ + CO₃²⁻  •  NO₂⁻ (+3) → NO₃⁻ (+5)',
      },
      {
        code: '6.2',
        title: ['Nitric acid as an oxidant', 'ඔක්සිකාරකයක් ලෙස නයිට්‍රික් අම්ලය'],
        text: [
          'In the usual equations for copper with nitric acid, Cu loses two electrons. Nitrate in dilute acid is reduced mainly to colourless NO, which forms brown NO₂ in air. With concentrated acid NO₂ is the main product. Count electrons transferred before balancing the remaining atoms.',
          'තඹ හා නයිට්‍රික් අම්ලය අතර ප්‍රතික්‍රියාවේදී Cu ඉලෙක්ට්‍රෝන දෙකක් පිට කරයි. තනුක අම්ලයේ නයිට්‍රේට් ප්‍රධාන වශයෙන් අවර්ණ NO බවට ඔක්සිහරණය වේ. එය වාතයේ දුඹුරු NO₂ සාදයි. සාන්ද්‍ර අම්ලයේ ප්‍රධාන වායුමය ඵලය NO₂ ය. පළමුව හුවමාරු වූ ඉලෙක්ට්‍රෝන ගණන සමාන කර ඉතිරි පරමාණු තුලනය කරන්න.',
        ],
        example: '3Cu + 8HNO₃ → 3Cu(NO₃)₂ + 2NO + 4H₂O  •  Cu + 4HNO₃ → Cu(NO₃)₂ + 2NO₂ + 2H₂O',
      },
      {
        code: '6.3',
        title: ['Solubility and thermal stability', 'ද්‍රාව්‍යතාව හා තාප ස්ථායිතාව'],
        text: [
          'Down group 2 hydroxides generally become more soluble and sulfates less soluble. Carbonates are sparingly soluble. Larger cations distort carbonate less so decomposition needs higher temperature. Most group 1 nitrates yield nitrites, whereas lithium and group 2 nitrates yield oxides, NO₂ and O₂.',
          'දෙවන කාණ්ඩයේ පහළට හයිඩ්‍රොක්සයිඩ ද්‍රාව්‍යතාව වැඩි වී සල්ෆේට් ද්‍රාව්‍යතාව අඩු වේ. කාබනේට් අල්ප ද්‍රාව්‍යයි. විශාල කැටායන කාබනේට් අඩුවෙන් විකෘති කරන නිසා විඝටනයට උෂ්ණත්වය වැඩි විය යුතුය. පළමු කාණ්ඩයේ බොහෝ නයිට්‍රේට් නයිට්‍රයිට් ද ලිතියම් හා දෙවන කාණ්ඩය ඔක්සයිඩ, NO₂ හා O₂ ද දෙයි.',
        ],
        example: 'CaCO₃ → CaO + CO₂  •  2KNO₃ → 2KNO₂ + O₂  •  2Mg(NO₃)₂ → 2MgO + 4NO₂ + O₂',
      },
      {
        code: '6.4',
        title: ['Transition metals', 'ආන්තරික ලෝහ'],
        text: [
          'Similar 3d and 4s energies permit several oxidation states. Partially filled d levels often give coloured ions. Variable oxidation states and surface adsorption help catalysis. Iron from haematite forms steel, copper conducts electricity and rutile supplies titanium.',
          '3d හා 4s ශක්ති ආසන්න බැවින් ඔක්සිකරණ අවස්ථා කිහිපයක් ඇත. අර්ධ වශයෙන් පිරුණු d මට්ටම් බොහෝ විට වර්ණවත් අයන දෙයි. විචල්‍ය ඔක්සිකරණ අංක හා පෘෂ්ඨ අධිශෝෂණය උත්ප්‍රේරණයට උපකාරී වේ. හෙමටයිට්වලින් යකඩත් රූටයිල්වලින් ටයිටේනියම්ත් ලැබේ. තඹ විද්‍යුත් සන්නායකයකි.',
        ],
        example: 'Fe²⁺ ∶ 3d⁶  •  Fe³⁺ ∶ 3d⁵  •  Cu²⁺ ∶ 3d⁹  •  Zn²⁺ ∶ 3d¹⁰',
      },
      {
        code: '6.5',
        title: ['Chromium and manganese', 'ක්‍රෝමියම් හා මැංගනීස්'],
        text: [
          'Higher oxidation states tend to form more acidic oxides. CrO is basic, Cr₂O₃ amphoteric and CrO₃ acidic. Acid converts yellow chromate to orange dichromate, an oxidant reduced to Cr³⁺. Manganese colours distinguish pale pink +2, brown-black +4 oxide, green +6 and purple +7.',
          'ඔක්සිකරණ අංකය වැඩි විට ඔක්සයිඩවල ආම්ලික ගුණය වැඩි වේ. CrO භාස්මික, Cr₂O₃ උභයගුණී හා CrO₃ ආම්ලිකයි. අම්ලයේ කහ ක්‍රෝමේට් තැඹිලි ඩයික්‍රෝමේට් බවට හැරේ. එය Cr³⁺ දක්වා ඔක්සිහරණය වේ. Mn හි +2 ලා රෝස, +4 ඔක්සයිඩය කළු දුඹුරු, +6 කොළ හා +7 දම් වේ.',
        ],
        example: '2CrO₄²⁻ + 2H⁺ ⇌ Cr₂O₇²⁻ + H₂O  •  Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O',
      },
      {
        code: '6.5',
        title: ['Permanganate titrations', 'පර්මැන්ගනේට් අනුමාපන'],
        text: [
          'In dilute sulfuric acid permanganate accepts five electrons. One mole reacts with five moles of Fe²⁺ or 2.5 moles of oxalate. Oxalate oxidation is initially slow and accelerated by Mn²⁺ formed. The first persistent pale pink is excess permanganate.',
          'තනුක සල්ෆියුරික් අම්ලයේ පර්මැන්ගනේට් ඉලෙක්ට්‍රෝන පහක් ගනී. එක් මවුලයක් Fe²⁺ මවුල පහක් හෝ ඔක්සලේට් මවුල 2.5 ක් සමග ක්‍රියා කරයි. මුලින් මන්දගාමී ඔක්සලේට් ඔක්සිකරණය නිපදවෙන Mn²⁺ මගින් වේගවත් වේ. රැඳෙන ලා රෝස පැහැය අතිරික්ත පර්මැන්ගනේට්ය.',
        ],
        example: '2MnO₄⁻ + 5C₂O₄²⁻ + 16H⁺ → 2Mn²⁺ + 10CO₂ + 8H₂O',
      },
      {
        code: '6.6',
        title: ['Ligands and coordination', 'ලිගන්ඩ හා සංගත අංකය'],
        text: [
          'A ligand donates a lone pair to a central ion. Count bonded donor atoms for coordination number. Name ligands first and give the metal oxidation state in Roman numerals. Anionic complex names end in -ate. Pink hexaaquacobalt(II) and blue tetrachloridocobaltate(II) illustrate ligand exchange.',
          'ලිගන්ඩයක් මධ්‍ය අයනයට එකසර යුගලයක් දෙයි. බැඳුණු දායක පරමාණු ගණන සංගත අංකයයි. ලිගන්ඩ මුලින් නම් කර ලෝහයේ ඔක්සිකරණ අංකය රෝම ඉලක්කමින් ලියන්න. ඍණ සංකීර්ණ නාමය ඒට් ලෙස අවසන් වේ. රෝස හෙක්සාඇක්වාකොබෝල්ට්(II) හා නිල් ටෙට්‍රාක්ලෝරිඩොකොබෝල්ටේට්(II) ලිගන්ඩ හුවමාරුව පෙන්වයි.',
        ],
        example: '[Co(H₂O)₆]²⁺ + 4Cl⁻ ⇌ [CoCl₄]²⁻ + 6H₂O',
      },
      {
        code: '6.6',
        title: ['Identifying cations', 'කැටායන හඳුනාගැනීම'],
        text: [
          'With OH⁻, Fe²⁺ gives a green precipitate turning brown in air, Fe³⁺ rust brown, Cu²⁺ pale blue, Ni²⁺ green and Cr³⁺ grey-green. Excess OH⁻ dissolves chromium hydroxide. Excess ammonia gives deep blue copper and blue-violet nickel complexes.',
          'OH⁻ සමග Fe²⁺ වාතයේ දුඹුරු වන කොළ අවක්ෂේපයක් ද Fe³⁺ මලකඩ දුඹුරු, Cu²⁺ ලා නිල්, Ni²⁺ කොළ හා Cr³⁺ අළු කොළ අවක්ෂේප ද දෙයි. වැඩිපුර OH⁻ හි ක්‍රෝමියම් හයිඩ්‍රොක්සයිඩය දිය වේ. අතිරික්ත ඇමෝනියා සමග තඹ තද නිල් හා නිකල් නිල් දම් සංකීර්ණ දෙයි.',
        ],
        example: 'Cu²⁺ + 2OH⁻ → Cu(OH)₂(s)  •  [Cu(NH₃)₄(H₂O)₂]²⁺  •  [Ni(NH₃)₆]²⁺',
      },
      {
        code: '6.6',
        title: ['Complex charge and denticity', 'සංකීර්ණයේ ආරෝපණය හා දායක ස්ථාන ගණන'],
        text: [
          'Each cyanide ligand contributes −1. In hexacyanidoferrate(II) the six ligands contribute −6, so the ion carries −4 and needs four K⁺. A bidentate ligand such as ethane-1,2-diamine (en) binds through two nitrogen atoms. Three such ligands occupy six coordination sites.',
          'සයනයිඩ් ලිගන්ඩයක ආරෝපණය −1කි. හෙක්සාසයනිඩෝෆෙරේට්(II) අයනයේ ලිගන්ඩ හයේ එකතුව −6 නිසා සමස්ත ආරෝපණය −4 වේ. තුලනයට K⁺ හතරක් අවශ්‍යය. එතේන්-1,2-ඩයමීන් (en) වැනි ද්විදන්ත ලිගන්ඩයක් නයිට්‍රජන් පරමාණු දෙකකින් බැඳේ. එවැනි ලිගන්ඩ තුනකින් සම්බන්ධීකරණ ස්ථාන හය පිරේ.',
        ],
        example: 'K₄[Fe(CN)₆]  •  +2 + 6(−1) = −4  •  [Co(en)₃]³⁺',
      },
    ],
    question: [
      '25.0 cm³ of Fe²⁺ needs 20.0 cm³ of 0.0200 mol dm⁻³ acidified permanganate. Find the Fe²⁺ concentration.',
      'Fe²⁺ ද්‍රාවණය 25.0 cm³ සඳහා ආම්ලික 0.0200 mol dm⁻³ පර්මැන්ගනේට් 20.0 cm³ අවශ්‍යයි. Fe²⁺ සාන්ද්‍රණය කීයද?',
    ],
    answer: [
      'Permanganate amount is 0.000400 mol. Multiply by five and divide by 0.0250 dm³ to obtain 0.0800 mol dm⁻³.',
      'පර්මැන්ගනේට් මවුල 0.000400 යි. පහෙන් ගුණ කර 0.0250 dm³ න් බෙදූ විට 0.0800 mol dm⁻³ ලැබේ.',
    ],
  },
  {
    number: 7,
    grade: 12,
    title: ['Fundamentals of organic chemistry', 'කාබනික රසායනයේ මූලික සංකල්ප'],
    topics: [
      {
        code: '7.1',
        title: ['Carbon skeletons', 'කාබන් සැකිලි'],
        text: [
          'Carbon makes four bonds and forms stable chains, branches and rings by catenation. Successive members of a homologous series differ by CH₂. Their functional groups give similar reactions, while greater electron count usually strengthens dispersion and raises boiling points.',
          'කාබන් බන්ධන හතරක් සාදා එකිනෙක බැඳී ස්ථායී දාම, ශාඛා හා වළලු තනයි. සමජාතීය ශ්‍රේණියක යාබද සාමාජිකයන් CH₂ කින් වෙනස් වේ. ක්‍රියාකාරී කාණ්ඩ නිසා සමාන ප්‍රතික්‍රියා ලැබේ. ඉලෙක්ට්‍රෝන වැඩි වන විට සාමාන්‍යයෙන් විසරණ බල හා තාපාංක වැඩි වේ.',
        ],
        example: 'CH₃OH → CH₃CH₂OH → CH₃CH₂CH₂OH',
      },
      {
        code: '7.2',
        title: ['Functional groups', 'ක්‍රියාකාරී කාණ්ඩ'],
        text: [
          'Look at what is attached to the carbonyl carbon. H indicates an aldehyde, two carbon groups a ketone, OH an acid, OR an ester, Cl an acid chloride and NH₂ a primary amide. An amine has no adjacent acyl group. Amino acids contain both amino and carboxyl groups.',
          'කාබොනයිල් කාබන්ට බැඳුණු කොටස් බලන්න. H නම් ඇල්ඩිහයිඩයකි. කාබන් කාණ්ඩ දෙකක් නම් කීටෝනයකි. OH අම්ලය ද OR එස්ටරය ද Cl අම්ල ක්ලෝරයිඩය ද NH₂ ප්‍රාථමික ඇමයිඩය ද දක්වයි. ඇමීනයක යාබද ඇසිල් කාණ්ඩයක් නැත. ඇමයිනෝ අම්ලවල ඇමයිනෝ හා කාබොක්සිල් දෙකම ඇත.',
        ],
        example: 'RCHO · RCOR′ · RCOOH · RCOOR′ · RCOCl · RCONH₂ · RNH₂ · H₂NCH₂COOH',
      },
      {
        code: '7.2',
        title: ['Electron movement', 'ඉලෙක්ට්‍රෝන චලනය'],
        text: [
          'Homolytic cleavage splits electrons equally into radicals. Heterolytic cleavage sends both to one atom, forming ions from a neutral molecule. A nucleophile donates an electron pair to an electrophile. Draw a curved pair arrow from the lone pair or bond to its destination.',
          'සමවිච්ඡේදනයේ ඉලෙක්ට්‍රෝන සමව බෙදී මුක්ත ඛණ්ඩ ලැබේ. විෂමවිච්ඡේදනයේ දෙකම එක පරමාණුවකට ගොස් උදාසීන අණුවකින් අයන ලැබේ. නියුක්ලියෝෆයිලය ඉලෙක්ට්‍රෝෆයිලයට යුගලයක් දෙයි. වක්‍ර ඊතලය එකසර යුගලයෙන් හෝ බන්ධනයෙන් අරඹන්න.',
        ],
        example: 'Cl₂ → 2Cl•  •  R–Br → R⁺ + Br⁻  •  ⁻OH + CH₃Br → CH₃OH + Br⁻',
      },
      {
        code: '7.3',
        title: ['IUPAC nomenclature', 'IUPAC නාමකරණය'],
        text: [
          'Choose a parent containing the principal functional group and the multiple bond where possible. Number the principal suffix first, then unsaturation, then substituents. Count the aldehyde or acid carbon as C1. List prefix names alphabetically, ignoring di and tri.',
          'ප්‍රධාන කාණ්ඩය හා හැකි විට බහු බන්ධනය ඇතුළත් මව් දාමය ගන්න. අඩු අංකය පළමුව ප්‍රධාන කාණ්ඩයටත් පසුව බහු බන්ධනයටත් ආදේශකවලටත් දෙන්න. ඇල්ඩිහයිඩ හෝ අම්ල කාබන් C1 යි. ඩයි හා ට්‍රයි නොසලකා උපසර්ග අකාරාදී පිළිවෙළට ලියන්න.',
        ],
        example: 'CH₃CH(OH)CH(CH₃)CH₃ → 3-methylbutan-2-ol  •  CH₂=CHCH₂COOH → but-3-enoic acid',
      },
      {
        code: '7.3',
        title: ['Reading a name back into a structure', 'නමෙන් ව්‍යුහය ගොඩනැගීම'],
        text: [
          'For ethyl 2-methylpropanoate, ethyl describes the group attached through oxygen. Propanoate is the three-carbon acid portion. Number from its carbonyl carbon and attach methyl at C2. Trace the bonds back to check that the molecule has six carbons altogether.',
          'එතිල් 2-මෙතිල්ප්‍රොපනෝඒට් නමේ එතිල් යනු ඔක්සිජන් හරහා බැඳුණු කොටසයි. ප්‍රොපනෝඒට් යනු කාබන් තුනක අම්ල කොටසයි. කාබොනිල් කාබන් පළමුව ගණන් කර දෙවන කාබනයට මෙතිල් කාණ්ඩය සම්බන්ධ කරන්න. මුළු කාබන් ගණන හයක් දැයි පරීක්ෂා කරන්න.',
        ],
        example: '(CH₃)₂CH–C(=O)–O–CH₂CH₃  •  C₆H₁₂O₂',
      },
      {
        code: '7.4',
        title: ['Structural isomerism', 'ව්‍යුහ සමාවයවිකතාව'],
        text: [
          'Same formula with different connectivity gives structural isomers. Change the skeleton for chain isomers, move a group for position isomers, or change functional class. Butane and 2-methylpropane differ in chain. Propan-1-ol and propan-2-ol differ in position. Ethanol and methoxymethane differ in function.',
          'එකම අණුක සූත්‍රයට වෙනස් සම්බන්ධතා ඇති විට ව්‍යුහ සමාවයවික ලැබේ. බියුටේන් හා 2-මෙතිල්ප්‍රොපේන් දාමයෙන් වෙනස් වේ. ප්‍රොපෑන්-1-ඔල් හා ප්‍රොපෑන්-2-ඔල් කාණ්ඩයේ පිහිටීමෙන් ද එතනෝල් හා මෙතොක්සිමෙතේන් ක්‍රියාකාරී කාණ්ඩයෙන් ද වෙනස් වේ.',
        ],
        example: 'C₄H₁₀ ∶ CH₃CH₂CH₂CH₃ / (CH₃)₃CH  •  C₂H₆O ∶ CH₃CH₂OH / CH₃OCH₃',
      },
      {
        code: '7.4',
        title: ['Geometric and optical isomers', 'ජ්‍යාමිතික හා ප්‍රකාශ සමාවයවික'],
        text: [
          'Stereoisomers share connectivity. Each alkene carbon must have two different groups for E/Z isomerism. Higher-priority groups on the same side give Z and opposite sides E. A tetrahedral carbon with four different groups can give non-superimposable mirror images. Equal amounts of enantiomers cancel optical rotation.',
          'අවකාශ සමාවයවිකවල සම්බන්ධතා සමානය. E/Z සඳහා ද්විත්ව බන්ධනයේ එක් එක් C ට වෙනස් කාණ්ඩ දෙකක් අවශ්‍යයි. වැඩි ප්‍රමුඛතා කාණ්ඩ එක පැත්තේ නම් Z ද විරුද්ධ පැතිවල නම් E ද වේ. වෙනස් කාණ්ඩ හතරක් ඇති චතුස්තලීය C මගින් අතිච්ඡාදනය කළ නොහැකි දර්පණ ප්‍රතිබිම්බ ලැබිය හැක. සම ප්‍රමාණවල භ්‍රමණය අවලංගු වේ.',
        ],
        example: 'CH₃CH=CHCH₃ → E / Z  •  CH₃C*H(OH)CH₂CH₃ → R / S',
      },
    ],
    question: ['Why does propene have no E/Z pair?', 'ප්‍රොපීන් සඳහා E/Z යුගලයක් නැත්තේ ඇයි?'],
    answer: [
      'In CH₂=CHCH₃ the first carbon carries two identical H atoms. Swapping them cannot give a new arrangement.',
      'CH₂=CHCH₃ හි පළමු කාබන්ට සමාන H දෙකක් ඇත. ඒවා හුවමාරු කළත් නව සැකැස්මක් නොලැබේ.',
    ],
  },
  {
    number: 8,
    grade: 12,
    title: ['Hydrocarbons and halohydrocarbons', 'හයිඩ්‍රොකාබන හා හැලෝහයිඩ්‍රොකාබන'],
    topics: [
      {
        code: '8.1',
        title: ['Alkanes, alkenes and alkynes', 'ඇල්කේන, ඇල්කීන හා ඇල්කයින'],
        text: [
          'For an open chain each double bond removes two H relative to saturation, a triple bond four. Alkane carbons are tetrahedral, alkene carbons planar and alkyne carbons linear. Nonpolar hydrocarbons mix poorly with water. Branching often lowers boiling point by reducing contact area.',
          'විවෘත දාමයක සංතෘප්ත තත්ත්වයට සාපේක්ෂව ද්විත්ව බන්ධනයකට H දෙකක් ද ත්‍රිත්වයකට හතරක් ද අඩු වේ. අදාළ කාබන් පිළිවෙළින් චතුස්තලීය, තලීය හා රේඛීය වේ. නිර්ධ්‍රැවීය හයිඩ්‍රොකාබන ජලයේ දියවීම අඩුයි. ශාඛා නිසා ස්පර්ශ වර්ගඵලය හා තාපාංකය බොහෝ විට අඩු වේ.',
        ],
        example: 'CₙH₂ₙ₊₂ (sp³) · CₙH₂ₙ (sp²) · CₙH₂ₙ₋₂ (sp)',
      },
      {
        code: '8.2',
        title: ['Radical substitution', 'මුක්ත ඛණ්ඩ ආදේශනය'],
        text: [
          'UV light initiates methane chlorination by splitting Cl₂. A chlorine radical removes H, then the methyl radical takes Cl from Cl₂ and regenerates the carrier. Combination of two radicals terminates a chain. Further substitution produces a mixture.',
          'පාරජම්බුල කිරණ Cl₂ බිඳ මීතේන් ක්ලෝරීනීකරණය අරඹයි. Cl මුක්ත ඛණ්ඩය H ඉවත් කරයි. මෙතිල් ඛණ්ඩය Cl₂ වෙතින් Cl ලබා දාම වාහකය නැවත සාදයි. ඛණ්ඩ දෙකක් එක් වීමෙන් දාමය නවතී. තවදුරටත් ආදේශනයෙන් මිශ්‍රණයක් ලැබේ.',
        ],
        example: 'Cl₂ → 2Cl•  •  Cl• + CH₄ → HCl + CH₃•  •  CH₃• + Cl₂ → CH₃Cl + Cl•  •  2CH₃• → C₂H₆',
      },
      {
        code: '8.2',
        title: ['Electrophilic addition', 'ඉලෙක්ට්‍රෝෆිලික ආකලනය'],
        text: [
          'The π bond of propene accepts H⁺ so that the more stable secondary carbocation forms. Br⁻ attack gives mainly 2-bromopropane (Markovnikov). With peroxide a radical route reverses HBr orientation. Br₂ gives a bridged bromonium ion then backside attack by Br⁻ in an inert solvent.',
          'ප්‍රොපීන්හි π බන්ධනය වඩා ස්ථායී ද්විතීයික කාබොකැටායනය ලැබෙන ලෙස H⁺ ගනී. Br⁻ ප්‍රහාරයෙන් ප්‍රධානව 2-බ්‍රෝමොප්‍රොපේන් ලැබේ. පෙරොක්සයිඩ සමග මුක්ත ඛණ්ඩ මාර්ගයෙන් HBr දිශාව මාරු වේ. නිෂ්ක්‍රිය ද්‍රාවකයක Br₂ මගින් පාලම් බ්‍රෝමෝනියම් අයනය සෑදී පිටුපසින් Br⁻ එක් වේ.',
        ],
        example: 'CH₃CH=CH₂ + HBr → CH₃CHBrCH₃  •  CH₃CH=CH₂ + Br₂ → CH₃CHBrCH₂Br',
      },
      {
        code: '8.2',
        title: ['Transformations of π bonds', 'π බන්ධන පරිවර්තන'],
        text: [
          'An alkene adds H₂ on Ni to form an alkane. Addition of sulfuric acid followed by hydrolysis gives an alcohol. Cold dilute alkaline permanganate gives a vicinal diol and brown MnO₂. An alkyne may add twice. Partial hydrogenation with Lindlar catalyst gives a cis alkene where possible.',
          'ඇල්කීනයකට Ni මත H₂ එක් වී ඇල්කේනය ලැබේ. සල්ෆියුරික් අම්ලය එක් කර ජල විච්ඡේදනයෙන් ඇල්කොහොලයක් ලැබේ. සිසිල් තනුක භාස්මික පර්මැන්ගනේට් යාබද ඩයෝලයක් හා දුඹුරු MnO₂ දෙයි. ඇල්කයිනයට දෙවරක් ආකලනය විය හැක. ලින්ඩ්ලා උත්ප්‍රේරකයෙන් හැකි විට සිස් ඇල්කීනය ලැබේ.',
        ],
        example: 'CH₂=CH₂ → CH₃CH₂OSO₃H → CH₃CH₂OH  •  RC≡CR′ + 2H₂ → RCH₂CH₂R′',
      },
      {
        code: '8.2',
        title: ['Terminal alkynes', 'අග්‍ර ඇල්කයින'],
        text: [
          'Greater s character stabilizes the acetylide ion. A strong base such as NaNH₂ removes terminal H. Ammoniacal silver(I) or copper(I) tests distinguish terminal from internal alkynes by precipitate formation. Acidic Hg²⁺ catalyses hydration to an enol which rearranges to a carbonyl compound.',
          's ලක්ෂණය වැඩි බැවින් ඇසිටිලයිඩ අයනය ස්ථායී වේ. NaNH₂ වැනි ප්‍රබල භස්මයක් අග්‍ර H ඉවත් කරයි. ඇමෝනීය සිල්වර්(I) හෝ කොපර්(I) සමග අවක්ෂේපයෙන් අග්‍ර ඇල්කයින වෙන් කර හඳුනාගත හැක. ආම්ලික Hg²⁺ මගින් ජල ආකලනයෙන් ඊනෝලයක් ලැබී කාබොනයිල් සංයෝගයකට හැරේ.',
        ],
        example: 'RC≡CH + NH₂⁻ → RC≡C⁻ + NH₃  •  HC≡CH → CH₂=CHOH → CH₃CHO',
      },
      {
        code: '8.2',
        title: ['Using oxidation products to find a double bond', 'ඔක්සිකරණ ඵලවලින් ද්විත්ව බන්ධනය සෙවීම'],
        text: [
          'For strong oxidative cleavage of an alkene, separate the two alkene carbons. A carbon carrying no H gives a ketone. One H gives a carboxylic acid and a terminal CH₂ gives CO₂. If the only organic product is ethanoic acid and both halves are identical, reconnect two CH₃CH fragments to obtain but-2-ene.',
          'ඇල්කීනයක් ප්‍රබල ලෙස ඔක්සිකරණයෙන් බිඳෙන විට ද්විත්ව බන්ධනයේ කාබන් දෙක වෙන් කර සලකන්න. H නැති කාබනයෙන් කීටෝනයක්ද H එකක් ඇති කාබනයෙන් කාබොක්සිලික් අම්ලයක්ද අන්තයේ CH₂ මගින් CO₂ ද ලැබේ. එකම කාබනික ඵලය එතනොයික් අම්ලය වී දෙපස සමාන නම් CH₃CH කොටස් දෙක එක් කර බියුට්-2-ඊන් ලැබේ.',
        ],
        example: 'CH₃CH=CHCH₃ + 4[O] → 2CH₃COOH',
      },
      {
        code: '8.3',
        title: ['Aromatic stabilization', 'ඇරෝමැටික ස්ථායිතාව'],
        text: [
          'Six planar sp² carbons in benzene contribute six parallel p orbitals. The delocalized π electrons give equal C–C lengths and less heat of hydrogenation than three isolated double bonds would predict. Substitution restores this stable system after a temporary loss of aromaticity.',
          'බෙන්සීන් තලයේ sp² කාබන් හයෙන් සමාන්තර p කාක්ෂික හයක් ලැබේ. විස්ථානගත π ඉලෙක්ට්‍රෝන නිසා C–C දිග සමානයි. හයිඩ්‍රජනීකරණ තාප ප්‍රමාණය හුදෙකලා ද්විත්ව තුනකට අපේක්ෂිත අගයට අඩුයි. ආදේශනය අවසානයේ ඇරෝමැටික ස්ථායිතාව නැවත ලැබේ.',
        ],
        example: 'C₆H₆ + 3H₂ → C₆H₁₂  •  C–C ≈ 139 pm',
      },
      {
        code: '8.4',
        title: ['Benzene reactions', 'බෙන්සීන් ප්‍රතික්‍රියා'],
        text: [
          'Ring electrons attack an electrophile and the intermediate loses H⁺. Nitration uses NO₂⁺, halogenation uses a Lewis acid such as FeBr₃. Friedel–Crafts alkylation and acylation introduce R and COR. Strong oxidation of an alkyl side chain with a benzylic H gives benzoic acid.',
          'වළල්ලේ ඉලෙක්ට්‍රෝන ඉලෙක්ට්‍රෝෆයිලයට පහර දී අතරමැදියෙන් H⁺ පිට වේ. නයිට්‍රීකරණයට NO₂⁺ ද හැලජනීකරණයට FeBr₃ වැනි ලුවිස් අම්ලයක් ද යෙදේ. ෆ්‍රීඩල් ක්‍රාෆ්ට්ස් ප්‍රතික්‍රියාවලින් R හා COR හඳුන්වා දෙයි. බෙන්සිලික් H සහිත ඇල්කයිල් දාමයේ ප්‍රබල ඔක්සිකරණයෙන් බෙන්සොයික් අම්ලය ලැබේ.',
        ],
        example: 'C₆H₆ + NO₂⁺ → C₆H₅NO₂ + H⁺  •  C₆H₅CH₃ + 3[O] → C₆H₅COOH + H₂O',
      },
      {
        code: '8.5',
        title: ['Directing effects', 'දිශානති බලපෑම'],
        text: [
          'OH, NH₂ and alkyl groups favour ortho and para attack. NO₂, CHO and COOH favour meta attack. Halogens withdraw inductively so they deactivate the ring, yet lone pair donation favours ortho and para substitution.',
          'OH, NH₂ හා ඇල්කයිල් කාණ්ඩ ඕතෝ හා පැරා ස්ථානවලටත් NO₂, CHO හා COOH මෙටා ස්ථානයටත් යොමු කරයි. හැලජන ප්‍රේරණයෙන් ඉලෙක්ට්‍රෝන ඇද වළල්ලේ සක්‍රියතාව අඩු කළත් එකසර යුගල දානය නිසා ඕතෝ හා පැරා ආදේශනයට ප්‍රිය කරයි.',
        ],
        example: '1,2 = ortho  •  1,3 = meta  •  1,4 = para',
      },
      {
        code: '8.6',
        title: ['Alkyl halides and elimination', 'ඇල්කයිල් හැලයිඩ හා ඉවත් කිරීම'],
        text: [
          'The carbon of C–X is electrophilic. Aqueous OH⁻ favours substitution in primary halides, CN⁻ extends the chain by one carbon, alkoxide can form an ether. Hot alcoholic base favours loss of a neighbouring H and X to form an alkene. Vinyl and aryl C–X bonds resist ordinary substitution.',
          'C–X හි C ඉලෙක්ට්‍රෝෆිලිකයි. ප්‍රාථමික හැලයිඩවල ජලීය OH⁻ ආදේශනයට හිතකරයි. CN⁻ කාබන් එකක් වැඩි කරයි. ඇල්කොක්සයිඩයෙන් ඊතර ලැබිය හැක. උණු මධ්‍යසාරීය භස්මය යාබද H හා X ඉවත් කර ඇල්කීනය සාදයි. වයිනයිල් හා ඇරිල් C–X සාමාන්‍ය ආදේශනයට ප්‍රතිරෝධීය.',
        ],
        example: 'C₂H₅Br + CN⁻ → C₂H₅CN + Br⁻  •  C₂H₅Br + OH⁻ → C₂H₄ + H₂O + Br⁻',
      },
      {
        code: '8.6',
        title: ['Grignard reagents', 'ග්‍රිනාඩ් ප්‍රතිකාරක'],
        text: [
          'Magnesium insertion in dry ether reverses carbon polarity. In RMgX the carbon acts as a base and nucleophile. Water, acids, alcohols or N–H bonds can protonate it to RH before a carbon–carbon bond can form.',
          'වියළි ඊතරයේ Mg ඇතුළත් වීමෙන් කාබන් ධ්‍රැවීයතාව මාරු වේ. RMgX හි කාබන් භස්මයක් හා නියුක්ලියෝෆයිලයක් වේ. ජලය, අම්ල, ඇල්කොහොල හෝ N–H මගින් C–C බන්ධනය සෑදීමට පෙර ප්‍රෝටෝනයක් දී RH සෑදිය හැක.',
        ],
        example: 'RX + Mg → RMgX  •  CH₃MgBr + H₂O → CH₄ + MgBrOH',
      },
      {
        code: '8.6',
        title: ['Building a longer carbon chain', 'කාබන් දාමය දිගු කිරීම'],
        text: [
          'Count the carbon atoms supplied by each reaction partner. A two-carbon Grignard reagent adds to a one-carbon aldehyde. The new bond connects the alkyl carbon to the carbonyl carbon. Hydrolysis gives propan-1-ol. Carbon dioxide instead supplies a carboxyl carbon, giving propanoic acid after acidification.',
          'එක් එක් ප්‍රතික්‍රියකයෙන් ලැබෙන කාබන් ගණන ගණින්න. කාබන් දෙකක ග්‍රිනාඩ් ප්‍රතික්‍රියකයක් එක් කාබනයක ඇල්ඩිහයිඩයකට එකතු වේ. නව බන්ධනය ඇල්කිල් කාබන් හා කාබොනිල් කාබන් අතරය. ජල විච්ඡේදනයෙන් ප්‍රොපන්-1-ඔල් ලැබේ. ඒ වෙනුවට CO₂ යෙදුවහොත් කාබොක්සිල් කාබනයක් එක් වී ආම්ලික කිරීමෙන් ප්‍රොපනොයික් අම්ලය ලැබේ.',
        ],
        example:
          'C₂H₅MgBr + HCHO → C₂H₅CH₂OMgBr → C₂H₅CH₂OH  •  C₂H₅MgBr + CO₂ → C₂H₅COOMgBr → C₂H₅COOH',
      },
      {
        code: '8.7',
        title: ['SN1 and SN2', 'SN1 හා SN2 යාන්ත්‍රණ'],
        text: [
          'SN2 makes and breaks bonds in one backside attack, inverting configuration. Steric crowding slows it. SN1 first loses the leaving group in a slow step. A planar carbocation then accepts attack from either face. Tertiary substrates stabilize this intermediate.',
          'SN2 හි පසුපස ප්‍රහාරයකින් එකවර බන්ධන සෑදී බිඳී වින්‍යාසය පෙරළේ. අවකාශ බාධා එය මන්ද කරයි. SN1 හි පළමුව සෙමින් ඉවත් වන කාණ්ඩය පිට වේ. තලීය කාබොකැටායනය දෙපසින්ම ප්‍රහාරයට ලක් විය හැක. තෘතීයික ව්‍යුහ එය ස්ථායී කරයි.',
        ],
        example: 'SN2 ∶ v = k[RX][Nu⁻]  •  SN1 ∶ v = k[RX]',
      },
    ],
    question: [
      'Which is faster in an SN2 reaction with the same nucleophile, CH₃Br or (CH₃)₃CBr?',
      'එකම නියුක්ලියෝෆයිලය සමග SN2 වේගවත් CH₃Br ද (CH₃)₃CBr ද?',
    ],
    answer: [
      'CH₃Br. Three methyl groups obstruct backside approach to the tertiary carbon in the other molecule.',
      'CH₃Br වේ. අනෙක් අණුවේ මෙතිල් කාණ්ඩ තුන තෘතීයික කාබන් වෙත පසුපසින් ළඟා වීම අවහිර කරයි.',
    ],
  },
  {
    number: 9,
    grade: 12,
    title: ['Organic compounds containing oxygen', 'ඔක්සිජන් අඩංගු කාබනික සංයෝග'],
    topics: [
      {
        code: '9.1',
        title: ['Alcohols', 'ඇල්කොහොල'],
        text: [
          'Classify by the number of carbon neighbours of the OH-bearing carbon. Hydrogen bonding raises boiling point. A longer hydrocarbon chain reduces water solubility. Sodium breaks O–H to form an alkoxide and H₂. HBr replaces OH by Br, while dehydration removes H and OH to make an alkene.',
          'OH දරන කාබන්ට බැඳුණු කාබන් ගණනින් වර්ග කරන්න. හයිඩ්‍රජන් බන්ධන තාපාංකය ඉහළ දමයි. දාමය දිගු වීමෙන් ජල ද්‍රාව්‍යතාව අඩු වේ. Na මගින් O–H බිඳී ඇල්කොක්සයිඩය හා H₂ ලැබේ. HBr මගින් OH වෙනුවට Br යෙදේ. විජලනයෙන් H හා OH ඉවත් වී ඇල්කීනය ලැබේ.',
        ],
        example: '2ROH + 2Na → 2RONa + H₂  •  C₂H₅OH → C₂H₄ + H₂O',
      },
      {
        code: '9.1',
        title: ['Alcohol oxidation', 'ඇල්කොහොල ඔක්සිකරණය'],
        text: [
          'PCC oxidizes a primary alcohol to an aldehyde. Excess acidified dichromate under reflux takes it to a carboxylic acid and changes orange to green. A secondary alcohol gives a ketone. A tertiary alcohol lacks the required H on the OH-bearing carbon.',
          'PCC ප්‍රාථමික ඇල්කොහොලය ඇල්ඩිහයිඩයක් කරයි. අතිරික්ත ආම්ලික ඩයික්‍රෝමේට් සමග ප්‍රතිවාහයේදී කාබොක්සිලික් අම්ලය දක්වා ඔක්සිකරණය වී තැඹිලි සිට කොළ වේ. ද්විතීයිකයෙන් කීටෝනයක් ලැබේ. තෘතීයිකයේ OH දරන C මත අවශ්‍ය H නැත.',
        ],
        example: 'CH₃CH₂OH → CH₃CHO → CH₃COOH  •  (CH₃)₂CHOH → (CH₃)₂CO',
      },
      {
        code: '9.1',
        title: ['Lucas test and substitution', 'ලූකස් පරීක්ෂාව හා ආදේශය'],
        text: [
          'Lucas reagent contains zinc chloride and concentrated hydrochloric acid. An insoluble chloroalkane causes cloudiness. At room temperature a simple tertiary alcohol turns cloudy almost immediately, a secondary alcohol after several minutes, and a primary alcohol usually remains clear. The more stable tertiary carbocation forms faster.',
          'ලූකස් ප්‍රතික්‍රියකයේ සින්ක් ක්ලෝරයිඩ් හා සාන්ද්‍ර හයිඩ්‍රොක්ලෝරික් අම්ලය ඇත. දිය නොවන ක්ලෝරොඇල්කේනය නිසා කැළඹිලි ස්වභාවයක් ඇති වේ. කාමර උෂ්ණත්වයේදී සරල තෘතීයික ඇල්කොහොලයක වහාමද ද්විතීයික එකක මිනිත්තු කිහිපයකින්ද එය පෙනේ. ප්‍රාථමික එකක් සාමාන්‍යයෙන් පැහැදිලිව පවතී. වඩා ස්ථායී තෘතීයික කාබොකැටායනය ඉක්මනින් සෑදේ.',
        ],
        example: '(CH₃)₃COH + HCl → (CH₃)₃CCl + H₂O',
      },
      {
        code: '9.2',
        title: ['Phenol acidity', 'ෆීනෝල්වල ආම්ලිකතාව'],
        text: [
          'The phenoxide ion spreads negative charge over oxygen and the ring, so phenol is more acidic than ethanol. NaOH forms sodium phenoxide but bicarbonate gives no CO₂. Partial double character in aryl C–O resists replacement by halide.',
          'ෆීනොක්සයිඩ අයනයේ ඍණ ආරෝපණය O හා වළල්ල පුරා පැතිරෙන බැවින් ෆීනෝල් එතනෝල්ට වඩා ආම්ලිකය. NaOH සමග සෝඩියම් ෆීනොක්සයිඩ ලැබුණත් බයිකාබනේට් සමග CO₂ නොලැබේ. ඇරිල් C–O හි අර්ධ ද්විත්ව ගුණය නිසා හැලයිඩ ආදේශනය අපහසුය.',
        ],
        example: 'C₆H₅OH + OH⁻ → C₆H₅O⁻ + H₂O',
      },
      {
        code: '9.3',
        title: ['Activated aromatic ring', 'සක්‍රිය වූ ඇරෝමැටික වළල්ල'],
        text: [
          'Lone pair donation by OH raises electron density at positions 2, 4 and 6. Phenol decolourizes bromine water and gives white 2,4,6-tribromophenol. Dilute nitric acid gives mainly the ortho and para nitrophenols.',
          'OH හි එකසර යුගල දානයෙන් 2, 4 හා 6 ස්ථානවල ඉලෙක්ට්‍රෝන ඝනත්වය වැඩි වේ. ෆීනෝල් බ්‍රෝමීන් ජලය අවර්ණ කර සුදු 2,4,6-ට්‍රයිබ්‍රෝමොෆීනෝල් දෙයි. තනුක නයිට්‍රික් අම්ලයෙන් ප්‍රධානව ඕතෝ හා පැරා නයිට්‍රොෆීනෝල් ලැබේ.',
        ],
        example: 'C₆H₅OH + 3Br₂ → C₆H₂Br₃OH + 3HBr',
      },
      {
        code: '9.4',
        title: ['Carbonyl addition', 'කාබොනයිල් ආකලනය'],
        text: [
          'A nucleophile attacks δ⁺ carbon as the π pair moves to O. Protonation gives an alcohol. CN⁻ addition gives a hydroxynitrile. Grignard addition to methanal, other aldehydes or ketones gives primary, secondary or tertiary alcohols respectively after hydrolysis.',
          'π යුගලය O වෙත යන විට නියුක්ලියෝෆයිලය δ⁺ කාබන් වෙත පහර දෙයි. ප්‍රෝටෝනයක් ලැබී ඇල්කොහොලයක් සෑදේ. CN⁻ මගින් හයිඩ්‍රොක්සිනයිට්‍රයිලයක් ලැබේ. ග්‍රිනාඩ් සමග මෙතනාලයෙන් ප්‍රාථමික, වෙනත් ඇල්ඩිහයිඩවලින් ද්විතීයික හා කීටෝනවලින් තෘතීයික ඇල්කොහොල ජල විච්ඡේදනයෙන් ලැබේ.',
        ],
        example: 'CH₃CHO + HCN → CH₃CH(OH)CN  •  CH₃CHO + CH₃MgBr → (CH₃)₂CHOMgBr → (CH₃)₂CHOH',
      },
      {
        code: '9.4',
        title: ['Aldehydes and ketones', 'ඇල්ඩිහයිඩ හා කීටෝන'],
        text: [
          'Both give yellow or orange 2,4-DNP hydrazones by addition then water loss. Tollens reagent gives a silver mirror with aldehydes. Fehling solution gives brick-red Cu₂O with simple aliphatic aldehydes. Ordinary ketones resist both. NaBH₄ reduces C=O to alcohol while Clemmensen reduction replaces C=O by CH₂.',
          'දෙකම 2,4-DNP සමග ආකලනයෙන් හා ජලය ඉවත් වීමෙන් කහ හෝ තැඹිලි හයිඩ්‍රසෝන දෙයි. ඇල්ඩිහයිඩ ටොලන්ස් සමග රිදී දර්පණයක් ද සරල ඇලිෆැටික ඇල්ඩිහයිඩ ෆෙලිං සමග ගඩොල් රතු Cu₂O ද දෙයි. සාමාන්‍ය කීටෝන දෙකටම ඍණයි. NaBH₄ මගින් ඇල්කොහොලය ද ක්ලෙමෙන්සන් ඔක්සිහරණයෙන් CH₂ ද ලැබේ.',
        ],
        example: 'CH₃COCH₃ + 2[H] → CH₃CH(OH)CH₃  •  CH₃CHO + [O] → CH₃COOH',
      },
      {
        code: '9.4',
        title: ['Aldol condensation', 'ඇල්ඩෝල් ඝනීභවනය'],
        text: [
          'Base removes H from the carbon next to a carbonyl. The enolate attacks a second molecule. Protonation gives a β-hydroxy carbonyl which may lose water on heating. Two ethanal molecules give a four-carbon product.',
          'භස්මය කාබොනයිලයට යාබද කාබන් වෙතින් H ඉවත් කරයි. ඊනොලේටය දෙවන අණුවට පහර දෙයි. ප්‍රෝටෝනයක් ගෙන β-හයිඩ්‍රොක්සි කාබොනයිලය ලැබී රත් කළ විට ජලය ඉවත් විය හැක. එතනාල් දෙකකින් කාබන් හතරක ඵලයක් ලැබේ.',
        ],
        example: '2CH₃CHO → CH₃CH(OH)CH₂CHO → CH₃CH=CHCHO + H₂O',
      },
      {
        code: '9.4',
        title: ['Iodoform test', 'අයඩොෆෝම් පරීක්ෂාව'],
        text: [
          'A methyl ketone produces a pale yellow precipitate of CHI₃ with alkaline iodine. Ethanal also responds. An alcohol gives the test if oxidation forms one of these carbonyl compounds. This distinguishes propan-2-ol from propan-1-ol. A positive result alone does not identify a unique molecule.',
          'මෙතිල් කීටෝනයක් ක්ෂාරීය අයඩින් සමඟ ලා කහ CHI₃ අවක්ෂේපයක් දෙයි. එතනල් ද එසේය. ඔක්සිකරණයෙන් මෙවැනි කාබොනිල් සංයෝගයක් දෙන ඇල්කොහොලයකටත් පරීක්ෂාව ධන වේ. ප්‍රොපන්-2-ඔල් හා ප්‍රොපන්-1-ඔල් වෙන් කර හඳුනාගත හැකිය. ධන ප්‍රතිඵලයක් පමණක් තනි සංයෝගයක් තහවුරු කිරීමට ප්‍රමාණවත් නැත.',
        ],
        example: 'RCOCH₃ + 3I₂ + 4OH⁻ → RCOO⁻ + CHI₃ + 3I⁻ + 3H₂O',
      },
      {
        code: '9.5',
        title: ['Carboxylic acids', 'කාබොක්සිලික් අම්ල'],
        text: [
          'Hydrogen-bonded dimers contribute to high boiling points. Two equivalent oxygens stabilize carboxylate, making the acid stronger than phenol. Bicarbonate releases CO₂. Reaction with an alcohol is reversible esterification. PCl₅ forms an acyl chloride and LiAlH₄ reduction followed by water gives a primary alcohol.',
          'හයිඩ්‍රජන් බන්ධිත ද්විඅණු නිසා තාපාංක ඉහළයි. සමාන O දෙක කාබොක්සිලේටය ස්ථායී කරන බැවින් ෆීනෝල්ට වඩා ආම්ලිකයි. බයිකාබනේට් සමග CO₂ පිට වේ. ඇල්කොහොල සමග ප්‍රතිවර්ත්‍ය එස්ටරීකරණය සිදු වේ. PCl₅ මගින් ඇසිල් ක්ලෝරයිඩයත් LiAlH₄ හා පසුව ජලයෙන් ප්‍රාථමික ඇල්කොහොලයත් ලැබේ.',
        ],
        example: 'RCOOH + HCO₃⁻ → RCOO⁻ + CO₂ + H₂O  •  CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O',
      },
      {
        code: '9.6',
        title: ['Acyl substitution', 'ඇසිල් ආදේශනය'],
        text: [
          'Attack on the acyl chloride carbonyl gives a tetrahedral intermediate. Re-forming C=O expels chloride. Water gives an acid, alcohol or phenol an ester, ammonia an amide and a primary amine an N-substituted amide. Excess base neutralizes the acid released.',
          'ඇසිල් ක්ලෝරයිඩයේ කාබොනයිලයට ප්‍රහාරයෙන් චතුස්තලීය අතරමැදියක් ලැබේ. C=O නැවත සෑදී ක්ලෝරයිඩ පිට වේ. ජලයෙන් අම්ලයත් ඇල්කොහොල හෝ ෆීනෝල්වලින් එස්ටරයත් ඇමෝනියාවෙන් ඇමයිඩයත් ප්‍රාථමික ඇමීනයෙන් N-ආදේශිත ඇමයිඩයත් ලැබේ. අතිරික්ත භස්මය අම්ලය උදාසීන කරයි.',
        ],
        example: 'RCOCl + 2OH⁻ → RCOO⁻ + Cl⁻ + H₂O  •  RCOCl + 2NH₃ → RCONH₂ + NH₄Cl',
      },
      {
        code: '9.6',
        title: ['Esters and amides', 'එස්ටර හා ඇමයිඩ'],
        text: [
          'Acid hydrolysis of an ester is reversible. Alkali traps carboxylate and drives hydrolysis forward. An ester normally accepts two Grignard additions. LiAlH₄ reduces esters to alcohols and amides to amines. Alkaline hydrolysis of a primary amide releases ammonia.',
          'එස්ටරයක අම්ල ජල විච්ඡේදනය ප්‍රතිවර්ත්‍යයි. ක්ෂාරය කාබොක්සිලේටය සාදා ඉදිරි ප්‍රතික්‍රියාවට හිතකර වේ. සාමාන්‍යයෙන් එස්ටරයකට ග්‍රිනාඩ් ආකලන දෙකක් වේ. LiAlH₄ එස්ටර ඇල්කොහොල බවටත් ඇමයිඩ ඇමීන බවටත් ඔක්සිහරණය කරයි. ප්‍රාථමික ඇමයිඩ භාස්මික ජල විච්ඡේදනයෙන් ඇමෝනියා පිට වේ.',
        ],
        example: 'RCOOR′ + OH⁻ → RCOO⁻ + R′OH  •  RCONH₂ + OH⁻ → RCOO⁻ + NH₃',
      },
    ],
    question: [
      'A C₃H₆O sample gives an orange 2,4-DNP precipitate but no silver mirror. Name it.',
      'C₃H₆O සාම්පලයක් 2,4-DNP සමග තැඹිලි අවක්ෂේපයක් දුන්නත් රිදී දර්පණයක් නොදෙයි. එය නම් කරන්න.',
    ],
    answer: [
      'Propanone. The first result suggests a carbonyl and the second rules out propanal under the test conditions.',
      'ප්‍රොපනෝන්ය. පළමු ප්‍රතිඵලය කාබොනයිලය දක්වයි. දෙවැන්නෙන් ප්‍රොපනාල් ඉවත් කළ හැක.',
    ],
  },
  {
    number: 10,
    grade: 12,
    title: ['Organic compounds containing nitrogen', 'නයිට්‍රජන් අඩංගු කාබනික සංයෝග'],
    topics: [
      {
        code: '10.1',
        title: ['Amines and aniline', 'ඇමීන හා ඇනිලීන්'],
        text: [
          'Count carbon groups on N to classify primary, secondary and tertiary amines. The N lone pair attacks alkyl halides. Primary amines form imines with aldehydes or ketones by loss of water and form amides with acyl chlorides. Aniline gives a white tribromo derivative with bromine water.',
          'N ට බැඳුණු කාබන් කාණ්ඩ ගණනින් ප්‍රාථමික, ද්විතීයික හා තෘතීයික ඇමීන වෙන් කරන්න. N එකසර යුගලය ඇල්කයිල් හැලයිඩවලට පහර දෙයි. ප්‍රාථමික ඇමීන ඇල්ඩිහයිඩ හෝ කීටෝන සමග ජලය ඉවත් වී ඉමීන ද ඇසිල් ක්ලෝරයිඩ සමග ඇමයිඩ ද සාදයි. ඇනිලීන් බ්‍රෝමීන් ජලය සමග සුදු ට්‍රයිබ්‍රෝමෝ ව්‍යුත්පන්නයක් දෙයි.',
        ],
        example: 'RNH₂ · R₂NH · R₃N  •  CH₃CHO + CH₃NH₂ ⇌ CH₃CH=NCH₃ + H₂O',
      },
      {
        code: '10.2',
        title: ['Comparing basicity', 'භාස්මිකතාව සැසඳීම'],
        text: [
          'A more available lone pair accepts H⁺ more readily. Alkyl groups donate electron density. In aniline the lone pair spreads into the ring. In amides it interacts strongly with C=O. Alcohol oxygen holds its pair more tightly than amine nitrogen.',
          'එකසර යුගලය පහසුවෙන් ලබා දිය හැකි විට H⁺ ගැනීම පහසුයි. ඇල්කයිල් කාණ්ඩ ඉලෙක්ට්‍රෝන ඝනත්වය වැඩි කරයි. ඇනිලීන්හි යුගලය වළල්ලට පැතිරේ. ඇමයිඩවල එය C=O සමග ප්‍රබලව අන්තර්ක්‍රියා කරයි. ඇල්කොහොලයේ O, ඇමීනයේ N ට වඩා යුගලය තදින් අල්ලා ගනී.',
        ],
        example: 'CH₃NH₂ > NH₃ > C₆H₅NH₂  •  RNH₂ + H₂O ⇌ RNH₃⁺ + OH⁻',
      },
      {
        code: '10.2',
        title: ['Free amines and ammonium salts', 'නිදහස් ඇමීන හා ඇමෝනියම් ලවණ'],
        text: [
          'Aniline dissolves poorly in water. In dilute acid it accepts a proton to form an ionic, water-soluble anilinium salt. Adding enough base regenerates neutral aniline. A neutral hydrocarbon cannot accept a proton this way, so the two have different solubilities in dilute acid.',
          'ඇනිලීන් ජලයේ දිය වන්නේ ස්වල්පයකි. තනුක අම්ලයේදී ප්‍රෝටෝනයක් ලබා ජලයේ දියවන අයනික ඇනිලීනියම් ලවණයක් සාදයි. ප්‍රමාණවත් භෂ්මයක් එක් කළ විට උදාසීන ඇනිලීන් නැවත ලැබේ. උදාසීන හයිඩ්‍රොකාබනයක් මෙලෙස ප්‍රෝටෝන ලබා නොගන්නා නිසා දෙකේ තනුක අම්ල ද්‍රාව්‍යතා වෙනස්ය.',
        ],
        example: 'C₆H₅NH₂ + H₃O⁺ ⇌ C₆H₅NH₃⁺ + H₂O  •  C₆H₅NH₃⁺ + OH⁻ → C₆H₅NH₂ + H₂O',
      },
      {
        code: '10.3',
        title: ['Diazonium salts', 'ඩයසෝනියම් ලවණ'],
        text: [
          'Primary aliphatic amines release nitrogen with nitrous acid. Aniline at 0–5 °C forms a diazonium ion in acidic solution. In substitution N₂ leaves. Warm water gives phenol, H₃PO₂ gives benzene, CuCl or CuBr gives a haloarene, CuCN gives a nitrile and KI gives iodobenzene.',
          'ප්‍රාථමික ඇලිෆැටික ඇමීන නයිට්‍රස් අම්ලය සමග N₂ පිට කරයි. ඇනිලීන් 0–5 °C හි ආම්ලිකව ඩයසෝනියම් අයනය සාදයි. ආදේශනයේදී N₂ පිට වේ. උණු ජලයෙන් ෆීනෝල්, H₃PO₂ මගින් බෙන්සීන්, CuCl හෝ CuBr මගින් හැලෝඇරීන, CuCN මගින් නයිට්‍රයිලය හා KI මගින් අයඩොබෙන්සීන් ලැබේ.',
        ],
        example: 'C₆H₅NH₂ + HNO₂ + H⁺ → C₆H₅N₂⁺ + 2H₂O  •  C₆H₅N₂⁺ + H₂O → C₆H₅OH + N₂ + H⁺',
      },
      {
        code: '10.3',
        title: ['Azo coupling', 'ඇසෝ යුග්මනය'],
        text: [
          'In coupling the two nitrogen atoms remain as a bridge. Phenoxide or 2-naphthol supplies an activated ring. Attack usually occurs para to OH in phenol if that site is free. Extended conjugation gives a strongly coloured dye, useful as evidence for a primary aromatic amine.',
          'යුග්මනයේදී N දෙක පාලමක් ලෙස ඉතිරි වේ. ෆීනොක්සයිඩය හෝ 2-නැෆ්තෝල් සක්‍රිය වළල්ල සපයයි. ෆීනෝල්හි OH ට පැරා ස්ථානය හිස් නම් බොහෝ විට එහි ප්‍රහාරය සිදු වේ. දිගු සංයුග්මනය නිසා තද වර්ණ සායමක් ලැබීම ප්‍රාථමික ඇරෝමැටික ඇමීනයක් සඳහා සාක්ෂියකි.',
        ],
        example: 'Ar–N₂⁺ + C₆H₅O⁻ → Ar–N=N–C₆H₄–OH',
      },
    ],
    question: [
      'Which is the stronger base, ethanamide or ethylamine? Explain using structure.',
      'එතනැමයිඩය හා එතිල්ඇමීනය අතර ප්‍රබල භස්මය කුමක්ද? ව්‍යුහයෙන් පහදන්න.',
    ],
    answer: [
      'Ethylamine. Its lone pair can accept H⁺ more readily. The ethanamide lone pair is delocalized towards the adjacent carbonyl.',
      'එතිල්ඇමීනයයි. එහි යුගලයට H⁺ පහසුවෙන් ගත හැක. එතනැමයිඩයේ යුගලය යාබද කාබොනයිලය වෙත විස්ථානගත වී ඇත.',
    ],
  },
  {
    number: 11,
    grade: 13,
    title: ['Chemical kinetics', 'රසායනික චාලකය'],
    topics: [
      {
        code: '11.1',
        title: ['Measuring reaction rate', 'ප්‍රතික්‍රියා ශීඝ්‍රතාව මැනීම'],
        text: [
          'At fixed volume use concentration change per unit time. Negate a falling reactant slope and divide by its coefficient for the reaction rate. A chord gives an average, a tangent the instantaneous value. The tangent at zero time gives the initial rate.',
          'නියත පරිමාවේ ඒකක කාලයක සාන්ද්‍රණ වෙනස ගන්න. අඩුවන ප්‍රතික්‍රියකයේ බෑවුමේ ලකුණ මාරු කර සංගුණකයෙන් බෙදන්න. ජ්‍යාය සාමාන්‍ය ශීඝ්‍රතාවත් ස්පර්ශකය ක්ෂණික අගයත් දෙයි. කාලය ශූන්‍යයේ ස්පර්ශකයෙන් ආරම්භක ශීඝ්‍රතාව ලැබේ.',
        ],
        example: '2A → B  •  v = −½ Δ[A]/Δt = Δ[B]/Δt  •  0.20/(2 × 10) = 0.010 mol dm⁻³ s⁻¹',
      },
      {
        code: '11.2',
        title: ['Collision theory', 'ගැටුම් වාදය'],
        text: [
          'Effective collisions require suitable orientation and enough energy to cross the activation barrier. Heating increases the fraction above the threshold. Compressing reacting gases at fixed temperature raises collision frequency without changing the energy distribution.',
          'සාර්ථක ගැටුමකට සුදුසු දිශානතිය හා සක්‍රියන ශක්ති බාධකය ඉක්මවන ශක්තිය අවශ්‍යයි. රත් කිරීමෙන් සීමාව ඉක්මවන භාගය වැඩි වේ. නියත උෂ්ණත්වයේ වායු සම්පීඩනය ශක්ති ව්‍යාප්තිය වෙනස් නොකර ගැටුම් සංඛ්‍යාතය වැඩි කරයි.',
        ],
        example: 'Eₐ = E‡ − E(reactants)  •  ΔH = Eₐ(forward) − Eₐ(reverse)',
      },
      {
        code: '11.3',
        title: ['Rate law and order', 'ශීඝ්‍රතා නියමය හා පෙළ'],
        text: [
          'Compare initial rates while changing one concentration at a time. Doubling A gives factors 1, 2 or 4 for orders 0, 1 or 2. Add exponents for overall order. Determine exponents from measurements. Coefficients of the overall equation alone cannot establish them.',
          'එක් වරකට එක් සාන්ද්‍රණයක් පමණක් වෙනස් කර ආරම්භක ශීඝ්‍රතා සසඳන්න. A දෙගුණ කළ විට 0, 1 හෝ 2 පෙළ සඳහා ගුණක 1, 2 හෝ 4 වේ. මුළු පෙළට ඝාත එකතු කරන්න. ඝාත පරීක්ෂණයෙන් සොයන්න. සමස්ත සමීකරණයේ සංගුණක පමණක් ප්‍රමාණවත් නැත.',
        ],
        example: 'v = k[A]ᵐ[B]ⁿ  •  [k] = (mol dm⁻³)^(1−m−n) s⁻¹',
      },
      {
        code: '11.3',
        title: ['Graphs and half-life', 'ප්‍රස්තාර හා අර්ධ ආයු කාලය'],
        text: [
          'Plotting rate against A gives a horizontal line for zero order, a straight line through the origin for first order and a parabola for second order. A first-order reactant halves in equal times. With 20 s half-life, three intervals leave one eighth.',
          'A සාන්ද්‍රණයට එරෙහි ශීඝ්‍රතා වක්‍රය ශූන්‍ය පෙළට තිරස්ය. පළමු පෙළට මූලය හරහා සරල රේඛාවකි. දෙවන පෙළට පරාවලයකි. පළමු පෙළේ සමාන කාලවලදී ප්‍රමාණය අඩක් වේ. අර්ධ ආයු කාලය 20 s නම් වාර තුනකින් අටෙන් එකක් ඉතිරි වේ.',
        ],
        example: '0 s → 0.800 M  •  20 s → 0.400 M  •  40 s → 0.200 M  •  60 s → 0.100 M',
      },
      {
        code: '11.3',
        title: ['Solving an initial-rate problem', 'ආරම්භක ශීඝ්‍රතා ගැටලුවක් විසඳීම'],
        text: [
          'With concentrations in mol dm⁻³, 0.10 A and 0.20 B give an initial rate of 0.0040 mol dm⁻³ s⁻¹. Doubling only A doubles the rate. Doubling only B quadruples it. The respective orders are one and two. Substitute the original values in the rate law to find k. Recheck by predicting the effect of doubling both concentrations.',
          'සාන්ද්‍රණ mol dm⁻³ වලින් ගත් විට A 0.10 හා B 0.20 සඳහා ආරම්භක ශීඝ්‍රතාව 0.0040 mol dm⁻³ s⁻¹ වේ. A පමණක් දෙගුණ කළ විට ශීඝ්‍රතාව දෙගුණ වේ. B පමණක් දෙගුණ කළ විට එය සිව්ගුණ වේ. පෙළ පිළිවෙළින් එක හා දෙකයි. මුල් අගයන් ආදේශ කර k සොයන්න. දෙකම දෙගුණ කළ විට ශීඝ්‍රතාව අටගුණ වේ දැයි පරීක්ෂා කරන්න.',
        ],
        example: 'v = k[A][B]²  •  k = 0.0040/(0.10 × 0.20²) = 1.0 dm⁶ mol⁻² s⁻¹  •  2 × 2² = 8',
      },
      {
        code: '11.4',
        title: ['Catalysts and experimental controls', 'උත්ප්‍රේරක හා පාලිත සාධක'],
        text: [
          'A catalyst offers a lower-barrier pathway for both directions and leaves equilibrium unchanged. A powder exposes more surface. Compare Mg experiments using identical strips and initial H₂ volume slopes. For sulfur turbidity from acidified thiosulfate, keep path length and cloudiness threshold fixed so 1/time approximates relative rate.',
          'උත්ප්‍රේරකය දෙදිශාවටම අඩු බාධක මාර්ගයක් දී සමතුලිතතාව වෙනස් නොකරයි. කුඩු කළ විට පෘෂ්ඨය වැඩිය. Mg සඳහා සමාන පටි හා ආරම්භක H₂ පරිමා බෑවුම් සසඳන්න. ආම්ලික තයෝසල්ෆේට්වල සල්ෆර් නිසා ඇති වන කැළඹිලි ස්වභාවය මැනීමේදී එකම දුර හා අවසාන මට්ටම ගත් විට 1/කාලය සාපේක්ෂ ශීඝ්‍රතාවට ආසන්නයි.',
        ],
        example: 'S₂O₃²⁻ + 2H⁺ → S + SO₂ + H₂O  •  60 s → 30 s ⇒ v₂/v₁ ≈ 2',
      },
      {
        code: '11.5',
        title: ['Steps and intermediates', 'පියවර හා අතරමැදි'],
        text: [
          'Each elementary step has a transition-state peak. A minimum between peaks represents an intermediate formed then consumed. Add steps and cancel intermediates to recover the net equation. A slow elementary first step can supply the rate law directly. Test it by changing Fe³⁺ at fixed iodide concentration.',
          'එක් මූලික පියවරකට සංක්‍රාන්ති අවස්ථා මුදුනක් ඇත. මුදුන් අතර අවමය සෑදී පසුව වැය වන අතරමැදියයි. පියවර එකතු කර අතරමැදි කපා හැර සමස්ත සමීකරණය ගන්න. මන්දගාමී මූලික මුල් පියවරෙන් ශීඝ්‍රතා නියමය ලැබිය හැක. අයඩයිඩ නියතව තබා Fe³⁺ වෙනස් කර පරීක්ෂා කරන්න.',
        ],
        example: '2Fe³⁺ + 2I⁻ → 2Fe²⁺ + I₂',
      },
    ],
    question: [
      'Doubling A quadruples the initial rate. Tripling B has no effect. What are the rate law and units of k for mol dm⁻³ and seconds?',
      'A දෙගුණ කළ විට ආරම්භක ශීඝ්‍රතාව සිව්ගුණ වේ. B තෙගුණ කළත් වෙනසක් නැත. නියමය හා k ඒකක මොනවාද?',
    ],
    answer: [
      'v = k[A]². B is zero order. Divide rate by concentration squared to get dm³ mol⁻¹ s⁻¹.',
      'v = k[A]² යි. B සම්බන්ධයෙන් ශූන්‍ය පෙළයි. ශීඝ්‍රතාව සාන්ද්‍රණයේ වර්ගයෙන් බෙදා dm³ mol⁻¹ s⁻¹ ලැබේ.',
    ],
  },
  {
    number: 12,
    grade: 13,
    title: ['Equilibrium', 'සමතුලිතතාව'],
    topics: [
      {
        code: '12.1',
        title: ['Dynamic equilibrium and Kc', 'ගතික සමතුලිතතාව හා Kc'],
        text: [
          'In a closed system opposing reactions continue at equal rates. Concentrations become constant but need not be equal. Raise equilibrium concentrations to the stoichiometric powers. Leave out pure solids and liquids. Reversing the equation inverts K and doubling it squares K.',
          'සංවෘත පද්ධතියේ ප්‍රතිවිරුද්ධ ප්‍රතික්‍රියා සමාන ශීඝ්‍රතාවලින් දිගටම සිදු වේ. සාන්ද්‍රණ නියත නමුත් සමාන වීම අවශ්‍ය නැත. සමතුලිත සාන්ද්‍රණ සංගුණකවල බලයට නංවන්න. පිරිසිදු ඝන හා ද්‍රව නොගන්න. සමීකරණය හරවන විට K පරස්පර වේ. දෙගුණ කළ විට K වර්ග වේ.',
        ],
        example: 'N₂ + 3H₂ ⇌ 2NH₃  •  Kc = [NH₃]²/([N₂][H₂]³)',
      },
      {
        code: '12.1',
        title: ['Equilibrium composition', 'සමතුලිත සංයුතිය'],
        text: [
          'Write initial, change and equilibrium rows. For one molar each of H₂ and I₂ with no HI, change by −x, −x and +2x. If equilibrium HI is 1.20 mol dm⁻³, both reactants have 0.40 left. With current values calculate Q. Q below K favours products.',
          'මුල් අගය, වෙනස හා සමතුලිත අගය ලියන්න. H₂ හා I₂ එක බැගින් හා HI ශූන්‍ය නම් වෙනස්කම් −x, −x හා +2x වේ. සමතුලිත HI සාන්ද්‍රණය 1.20 නම් ප්‍රතික්‍රියක දෙකම 0.40 බැගින් ඉතිරි වේ. වත්මන් අගයන්ගෙන් Q ගන්න. Q අගය K ට අඩු නම් ඵල සෑදේ.',
        ],
        example: 'H₂ + I₂ ⇌ 2HI  •  2x = 1.20  •  Kc = 1.20²/0.40² = 9',
      },
      {
        code: '12.1',
        title: ['Pressure and Le Chatelier', 'පීඩනය හා ලෙ ශාතලියේ මූලධර්මය'],
        text: [
          'Use partial pressures in Kp. Count only gaseous coefficients in Δn. Compression favours fewer gas moles. Heating favours the endothermic direction and changes K. Brown NO₂ increases on warming colourless N₂O₄. Adding Fe³⁺ to thiocyanate equilibrium deepens the red complex colour.',
          'Kp සඳහා ආංශික පීඩන යොදන්න. Δn සඳහා වායු සංගුණක පමණක් ගන්න. සම්පීඩනය අඩු වායු මවුල පැත්තට හිතකරයි. රත් කිරීම තාප අවශෝෂක දිශාවට හිතකර වී K වෙනස් කරයි. අවර්ණ N₂O₄ රත් කළ විට දුඹුරු NO₂ වැඩි වේ. තයෝසයනේට් සමතුලිතතාවට Fe³⁺ එක් කළ විට රතු පැහැය තද වේ.',
        ],
        example:
          'Kp = Kc × (RT)^(Δn)  •  Δn = 2 − 1 = 1  •  N₂O₄(g) ⇌ 2NO₂(g)  •  Fe³⁺ + SCN⁻ ⇌ [FeSCN]²⁺',
      },
      {
        code: '12.2',
        title: ['Acid and base models', 'අම්ල හා භස්ම වාද'],
        text: [
          'Arrhenius acids increase aqueous H₃O⁺ and bases increase OH⁻. Brønsted–Lowry acids donate H⁺ and bases accept it. Conjugate pairs differ by one H⁺. Lewis acids accept an electron pair, so BF₃ can be acidic without H. NH₃ supplies the pair.',
          'ආර්හීනියස් අනුව ජලයේ අම්ල H₃O⁺ ද භස්ම OH⁻ ද වැඩි කරයි. බ්‍රොන්ස්ටඩ් ලෝරි අනුව අම්ල H⁺ දෙන අතර භස්ම එය ගනී. සංයුග්මක යුගලයක වෙනස එක් H⁺ යි. ලුවිස් අම්ල ඉලෙක්ට්‍රෝන යුගලයක් ගන්නා බැවින් H නැති BF₃ ද අම්ලයකි. NH₃ යුගලය දෙයි.',
        ],
        example: 'NH₃ + H₂O ⇌ NH₄⁺ + OH⁻  •  BF₃ + NH₃ → F₃B←NH₃',
      },
      {
        code: '12.2',
        title: ['pH and water', 'pH හා ජලය'],
        text: [
          'For dilute solutions take the negative base-ten logarithm of H₃O⁺ concentration. At 25 °C pH plus pOH is 14. Neutrality means equal H₃O⁺ and OH⁻ at any temperature. For strong acid–base mixtures subtract reacting moles before dividing excess by total volume.',
          'තනුක ද්‍රාවණ සඳහා H₃O⁺ සාන්ද්‍රණයේ දහය පාද ලඝුගණකයේ ඍණ අගය ගන්න. 25 °C හි pH හා pOH එකතුව 14 යි. ඕනෑම උෂ්ණත්වයක උදාසීන විට H₃O⁺ හා OH⁻ සමානයි. ප්‍රබල අම්ල භස්ම මිශ්‍රණයක ප්‍රතික්‍රියා කරන මවුල අඩු කර අතිරික්තය මුළු පරිමාවෙන් බෙදන්න.',
        ],
        example: 'Kw = [H₃O⁺][OH⁻]  •  pH = −log₁₀[H₃O⁺]  •  0.0020 M NaOH → pOH = 2.70 → pH = 11.30',
      },
      {
        code: '12.2',
        title: ['Weak electrolytes and salt hydrolysis', 'දුබල විද්‍යුත් විච්ඡේද්‍ය හා ලවණ ජල විච්ඡේදනය'],
        text: [
          'For HA of concentration c with fraction α dissociated, Ostwald’s relation gives Ka. Dilution increases α. If α is small use the square-root estimate. Ethanoate forms OH⁻ with water. Ammonium forms H₃O⁺. For a conjugate pair find the missing constant from Kw.',
          'c සාන්ද්‍රණයේ HA හි විඝටිත භාගය α නම් ඔස්ට්වල්ඩ් සම්බන්ධයෙන් Ka ලැබේ. තනුක කළ විට α වැඩි වේ. α කුඩා නම් වර්ගමූල ආසන්නය ගන්න. එතනෝඒට් ජලය සමග OH⁻ ද ඇමෝනියම් H₃O⁺ ද සාදයි. සංයුග්මක යුගලයක නොදන්නා නියතය Kw මගින් ගන්න.',
        ],
        example: 'Ka = cα²/(1−α)  •  KaKb = Kw  •  [H₃O⁺] ≈ √(Ka c) = √(10⁻⁵ × 0.10) = 10⁻³ M → pH 3',
      },
      {
        code: '12.2',
        title: ['Titration curves and indicators', 'අනුමාපන වක්‍ර හා දර්ශක'],
        text: [
          'Equivalence is a mole condition. The endpoint is a colour change. Fit the indicator range near pKIn ± 1 inside the steep jump. For weak acid with strong base choose phenolphthalein. For strong acid with weak base choose methyl orange. Carbonate accepts one H⁺ at the first endpoint and another at the second.',
          'සමක ලක්ෂ්‍යය මවුල අනුපාතයෙන් ද අවසාන ලක්ෂ්‍යය වර්ණ වෙනසින් ද හඳුනයි. pKIn ± 1 පරාසය තීව්‍ර වෙනස තුළ තෝරන්න. දුබල අම්ල හා ප්‍රබල භස්මයට ෆීනෝල්ෆ්තැලීන් ද ප්‍රබල අම්ල හා දුබල භස්මයට මෙතිල් ඔරේන්ජ් ද ගන්න. කාබනේට් පළමු හා දෙවන ලක්ෂ්‍යවලදී H⁺ එක බැගින් ගනී.',
        ],
        example: 'CO₃²⁻ → HCO₃⁻ → CO₂ + H₂O  •  V₂(total) = 2V₁',
      },
      {
        code: '12.2',
        title: ['Calculating the pH of a salt', 'ලවණ ද්‍රාවණයක pH ගණනය'],
        text: [
          'In 0.10 M sodium ethanoate, Na⁺ is a spectator ion. Ethanoate accepts a proton from water. Given Ka for ethanoic acid as 1.8 × 10⁻⁵ at 25 °C, divide Kw by Ka. The small base constant justifies neglecting the change in ethanoate concentration. Calculate pOH first and subtract it from 14.',
          '0.10 M සෝඩියම් එතනෝඒට් ද්‍රාවණයේ Na⁺ ප්‍රේක්ෂක අයනයකි. එතනෝඒට් ජලයෙන් ප්‍රෝටෝනයක් ලබාගනී. 25 °C දී එතනොයික් අම්ලයේ Ka අගය 1.8 × 10⁻⁵ නම් Kw එයින් බෙදන්න. Kb කුඩා බැවින් එතනෝඒට් සාන්ද්‍රණ වෙනස නොසලකා හැරිය හැකිය. පළමුව pOH සොයා 14න් අඩු කරන්න.',
        ],
        example:
          'Kb = 10⁻¹⁴/(1.8 × 10⁻⁵)  •  [OH⁻] ≈ √(0.10 Kb) = 7.45 × 10⁻⁶ M  •  pH = 14 − 5.13 = 8.87',
      },
      {
        code: '12.3',
        title: ['Buffer solutions', 'ස්වාරක්ෂක ද්‍රාවණ'],
        text: [
          'A weak acid removes added OH⁻ and its conjugate base consumes added H⁺. Rearrange Ka and take logarithms for the Henderson–Hasselbalch equation. Use the amounts remaining after neutralization. Equal amounts give pH = pKa at half-equivalence. Higher total concentration gives more capacity.',
          'දුබල අම්ලය එක් කළ OH⁻ ඉවත් කරන අතර සංයුග්මක භස්මය H⁺ වැය කරයි. Ka නැවත සකසා ලඝුගණක ගත් විට හෙන්ඩර්සන් සමීකරණය ලැබේ. උදාසීන වීමෙන් ඉතිරි ප්‍රමාණ ගන්න. අර්ධ සමක ලක්ෂ්‍යයේ දෙක සමාන බැවින් pH = pKa යි. මුළු සාන්ද්‍රණය වැඩි විට ධාරිතාව වැඩිය.',
        ],
        example: 'pH = pKa + log₁₀([A⁻]/[HA])  •  4.76 + log₁₀(20/10) = 5.06',
      },
      {
        code: '12.4',
        title: ['Solubility product and precipitation', 'ද්‍රාව්‍යතා ගුණිතය හා අවක්ෂේපණය'],
        text: [
          'For a sparingly soluble salt write the dissolution equation first. The ion product Qsp uses concentrations after mixing. Above Ksp precipitation is favoured, at equality the solution is saturated. A common ion suppresses dissolution. The lower precipitation threshold allows selective ion separation.',
          'අල්ප ද්‍රාව්‍ය ලවණයේ දියවීමේ සමීකරණය මුලින් ලියන්න. Qsp සඳහා මිශ්‍රණයෙන් පසු සාන්ද්‍රණ ගන්න. එය Ksp ට වැඩි නම් අවක්ෂේපණය හිතකරය. සමාන නම් සංතෘප්තයි. පොදු අයනය දියවීම අඩු කරයි. අවක්ෂේපණ සීමා වෙනසින් අයන වෙන් කළ හැක.',
        ],
        example: 'AgCl(s) ⇌ Ag⁺ + Cl⁻  •  Ksp = [Ag⁺][Cl⁻]  •  [Ag⁺]₍sat₎ = Ksp/[Cl⁻]',
      },
      {
        code: '12.4',
        title: ['Calcium hydroxide practical', 'කැල්සියම් හයිඩ්‍රොක්සයිඩ පරීක්ෂණය'],
        text: [
          'Titrating a known volume of clear saturated limewater with standard acid measures OH⁻. In pure water each dissolved formula unit yields two hydroxides per calcium. If [OH⁻] is 0.020 mol dm⁻³ then [Ca²⁺] is 0.010. Avoid dissolved CO₂ because it consumes hydroxide.',
          'පැහැදිලි සංතෘප්ත හුණු දිය දන්නා පරිමාවක් සම්මත අම්ලයෙන් අනුමාපනය කර OH⁻ සොයයි. පිරිසිදු ජලයේ එක් Ca²⁺ ට OH⁻ දෙකකි. [OH⁻] 0.020 නම් [Ca²⁺] 0.010 වේ. දියවූ CO₂ හයිඩ්‍රොක්සයිඩ වැය කරන බැවින් ප්‍රතිඵලය වෙනස් වේ.',
        ],
        example: 'Ca(OH)₂(s) ⇌ Ca²⁺ + 2OH⁻  •  Ksp = s(2s)² = 4s³ = 4.0 × 10⁻⁶ mol³ dm⁻⁹',
      },
      {
        code: '12.4',
        title: ['Will a precipitate appear on mixing?', 'මිශ්‍ර කළ විට අවක්ෂේපයක් ලැබේද?'],
        text: [
          'Mix equal volumes of 0.00010 M AgNO₃ and 0.00010 M NaCl. The volume doubles, halving each concentration before precipitation. Their product exceeds the given Ksp of 1.8 × 10⁻¹⁰ mol² dm⁻⁶. Solid forms until the dissolved ions satisfy Ksp. Ion amounts started equal and the solid removes them equally.',
          '0.00010 M AgNO₃ හා 0.00010 M NaCl සමාන පරිමා මිශ්‍ර කළ විට පරිමාව දෙගුණ වන නිසා අවක්ෂේප වීමට පෙර එක් එක් සාන්ද්‍රණය අඩක් වේ. ගුණිතය දී ඇති Ksp අගය වන 1.8 × 10⁻¹⁰ mol² dm⁻⁶ ඉක්මවයි. ද්‍රාවණයේ අයන ගුණිතය Ksp වන තෙක් ඝනය සෑදේ. මුලදී අයන ප්‍රමාණ සමාන වන අතර ඉවත් වන්නේද සමාන ප්‍රමාණවලිනි.',
        ],
        example: 'Qsp = (5.0 × 10⁻⁵)² = 2.5 × 10⁻⁹ > Ksp  •  [Ag⁺] = [Cl⁻] ≈ 1.34 × 10⁻⁵ M',
      },
      {
        code: '12.5',
        title: ['Phase equilibrium of water', 'ජලයේ කලාප සමතුලිතතාව'],
        text: [
          'In a closed vessel equal evaporation and condensation rates establish saturated vapour pressure. Boiling occurs when this reaches external pressure. On a pressure–temperature diagram three boundaries meet at the triple point. Ice is less dense than liquid water so the fusion curve slopes negatively. The vapour curve ends at the critical point.',
          'සංවෘත බඳුනක වාෂ්පීකරණ හා ඝනීභවන ශීඝ්‍රතා සමාන විට සංතෘප්ත වාෂ්ප පීඩනය ලැබේ. එය බාහිර පීඩනයට සමාන විට තාපාංකය ලැබේ. පීඩන උෂ්ණත්ව ප්‍රස්තාරයේ ත්‍රික ලක්ෂ්‍යයේ සීමා තුන හමුවේ. අයිස් ඝනත්වය අඩු නිසා විලයන වක්‍රයේ බෑවුම ඍණයි. වාෂ්ප වක්‍රය අවධි ලක්ෂ්‍යයෙන් අවසන් වේ.',
        ],
        example: 'H₂O(s) ⇌ H₂O(l) ⇌ H₂O(g)  •  273.16 K, ≈ 611 Pa',
      },
      {
        code: '12.6',
        title: ['Raoult law and distillation', 'රවුල් නියමය හා ආසවනය'],
        text: [
          'For ideal miscible liquids multiply each pure vapour pressure by its liquid mole fraction. Divide the partial pressure by the total for the vapour fraction. Weaker unlike attractions give positive deviations, stronger ones negative. Repeated vaporization and condensation enrich the more volatile component in fractional distillation.',
          'පරිපූර්ණ මිශ්‍ර ද්‍රව සඳහා පිරිසිදු වාෂ්ප පීඩන අදාළ ද්‍රව මවුල භාගවලින් ගුණ කරන්න. වාෂ්ප මවුල භාගයට ආංශික පීඩනය මුළු පීඩනයෙන් බෙදන්න. අසමාන අණු අතර දුබල ආකර්ෂණ ධන අපගමන ද ප්‍රබල ආකර්ෂණ ඍණ අපගමන ද දෙයි. භාගික ආසවනයෙන් වඩා වාෂ්පශීලී සංඝටකය වැඩි වේ.',
        ],
        example: 'p = xₐp°ₐ + xᵦp°ᵦ = 0.40(80) + 0.60(30) = 50 kPa  •  yₐ = 32/50 = 0.64',
      },
      {
        code: '12.6',
        title: ['Reading a boiling point diagram', 'තාපාංක රූප සටහන කියවීම'],
        text: [
          'At constant pressure mark composition horizontally and temperature vertically. Heat the liquid at fixed composition until the lower bubble curve is reached. Draw a horizontal line to the upper dew curve to read the composition of the first vapour. Below both curves only liquid exists, between them both phases coexist and above them only vapour remains.',
          'නියත පීඩනයේදී තිරස් අක්ෂයේ සංයුතියද සිරස් අක්ෂයේ උෂ්ණත්වයද ලකුණු කරන්න. පහළ බුබුළු වක්‍රය හමු වන තෙක් ද්‍රවයේ ආරම්භක සංයුතියෙන් සිරස්ව ඉහළට යන්න. එතැන් සිට ඉහළ පිනි වක්‍රයට තිරස් රේඛාවක් ඇඳ පළමු වාෂ්පයේ සංයුතිය කියවන්න. වක්‍ර දෙකට පහළින් ද්‍රවයද අතර කලාපයේ කලා දෙකමද ඉහළින් වාෂ්පයද ඇත.',
        ],
        example: 'T < T(bubble) → L  •  T(bubble) < T < T(dew) → L + V  •  T > T(dew) → V',
      },
      {
        code: '12.7',
        title: ['Partition coefficient', 'විභාග සංගුණකය'],
        text: [
          'At fixed temperature the same molecular species distributes between two immiscible phases in a constant concentration ratio for dilute solutions. State the layer order. With K = 4 and equal volumes, four fifths enter the organic phase. Repeated smaller portions improve extraction. Ionization can change the observed ratio for ethanoic acid.',
          'නියත උෂ්ණත්වයේ එකම අණුක විශේෂය අමිශ්‍ර තනුක කලාප දෙක අතර නියත සාන්ද්‍රණ අනුපාතයකින් බෙදේ. ස්තර අනුපිළිවෙළ දක්වන්න. K = 4 හා පරිමා සමාන නම් පහෙන් හතරක් කාබනික ස්තරයට යයි. කුඩා කොටස් කිහිපයකින් නිස්සාරණය වැඩි වේ. එතනොයික් අම්ල අයනීකරණය මනින අනුපාතය වෙනස් කළ හැක.',
        ],
        example: 'K = c(org)/c(aq)  •  n(aq)/n₀ = V(aq)/(V(aq) + K × V(org))',
      },
    ],
    question: [
      'A buffer has 20 mmol HA and 20 mmol A⁻ with pKa 4.76. What happens after 5 mmol HCl is added?',
      'pKa 4.76 වන ස්වාරක්ෂකයක HA හා A⁻ 20 mmol බැගින් ඇත. HCl 5 mmol එක් කළ පසු pH කීයද?',
    ],
    answer: [
      'H⁺ converts 5 mmol A⁻ to HA. The amounts are now 15 and 25 mmol. pH = 4.76 + log₁₀(15/25) ≈ 4.54.',
      'H⁺ මගින් A⁻ 5 mmol ක් HA බවට හැරේ. දැන් A⁻ 15 හා HA 25 mmol යි. pH = 4.76 + log₁₀(15/25) ≈ 4.54.',
    ],
  },
  {
    number: 13,
    grade: 13,
    title: ['Electrochemistry', 'විද්‍යුත් රසායනය'],
    topics: [
      {
        code: '13.1',
        title: ['Conductance and conductivity', 'සන්නයනය හා සන්නායකතාව'],
        text: [
          'Conductance is the reciprocal of resistance. Correct for electrode area and separation to get conductivity. Mobile ions carry current in melts and solutions. Strong electrolytes ionize extensively, weak ones partly. Sugar solution adds no ions. Heating generally increases ionic mobility and dilution generally lowers conductivity.',
          'සන්නයනය ප්‍රතිරෝධයේ පරස්පරයයි. ඉලෙක්ට්‍රෝඩ වර්ගඵලය හා පරතරය සැලකීමෙන් සන්නායකතාව ලැබේ. ද්‍රව ලවණ හා ද්‍රාවණවල ජංගම අයන ධාරාව ගෙන යයි. ප්‍රබල විද්‍යුත් විච්ඡේද්‍ය බොහෝ දුරට ද දුබල ඒවා අර්ධව ද අයනීකරණය වේ. සීනි අයන නොදෙයි. රත් කිරීමෙන් සාමාන්‍යයෙන් අයන චලතාව වැඩි වී තනුක කිරීමෙන් සන්නායකතාව අඩු වේ.',
        ],
        example: 'G = 1/R  •  κ = Gℓ/A  •  R = 50 Ω, ℓ/A = 100 m⁻¹ → κ = 2 S m⁻¹',
      },
      {
        code: '13.2',
        title: ['Reversible electrodes', 'ප්‍රතිවර්ත්‍ය ඉලෙක්ට්‍රෝඩ'],
        text: [
          'A metal in its ion solution exchanges electrons at the interface. A silver electrode coated with AgCl responds to chloride. In a Fe³⁺/Fe²⁺ solution inert platinum transfers electrons. Write potentials as reductions relative to the standard hydrogen electrode, assigned 0 V.',
          'ලෝහය හා එහි අයන ද්‍රාවණය අතර අතුරු මුහුණතේ ඉලෙක්ට්‍රෝන හුවමාරු වේ. AgCl ආලේපිත රිදී ඉලෙක්ට්‍රෝඩය ක්ලෝරයිඩයට සංවේදීයි. Fe³⁺/Fe²⁺ ද්‍රාවණයේ නිෂ්ක්‍රිය ප්ලැටිනම් ඉලෙක්ට්‍රෝන මාරු කරයි. සම්මත හයිඩ්‍රජන් ඉලෙක්ට්‍රෝඩයේ 0 V ට සාපේක්ෂව ඔක්සිහරණ විභව ලියන්න.',
        ],
        example: 'Zn²⁺ + 2e⁻ ⇌ Zn  •  AgCl(s) + e⁻ ⇌ Ag(s) + Cl⁻  •  Fe³⁺ + e⁻ ⇌ Fe²⁺',
      },
      {
        code: '13.2',
        title: ['Standard conditions and the liquid junction', 'සම්මත තත්ත්ව හා ද්‍රව සන්ධිය'],
        text: [
          'Compare the test half-cell with a hydrogen electrode using an open circuit and a high-resistance voltmeter. Standard potentials refer to unit activities, gases at 1 bar and a stated temperature, often 298 K. Changing ion concentration or gas pressure may shift the measured potential. Ions diffusing at unequal speeds cause a liquid junction potential. A suitable salt bridge reduces this error.',
          'පරීක්ෂා කරන අර්ධ කෝෂය හයිඩ්‍රජන් ඉලෙක්ට්‍රෝඩයක් සමඟ සසඳා විවෘත පරිපථයක ඉහළ ප්‍රතිරෝධී වෝල්ට්මීටරයකින් මනින්න. සම්මත විභව සඳහා සක්‍රියතා එකක්ද වායු පීඩනය 1 bar ද නියමිත උෂ්ණත්වයක්ද ගනී. බොහෝ විට එය 298 K ය. සාන්ද්‍රණය හෝ පීඩනය වෙනස් කළ විට විභවය වෙනස් විය හැකිය. අයන අසමාන වේගවලින් විසරණය වීමෙන් ද්‍රව සන්ධි විභවයක් ඇති වේ. සුදුසු ලවණ සේතුවකින් එම දෝෂය අඩු වේ.',
        ],
        example: '2H⁺(aq) + 2e⁻ ⇌ H₂(g)  •  E° = 0.00 V',
      },
      {
        code: '13.3',
        title: ['Daniell cell and EMF', 'ඩැනියෙල් කෝෂය හා විද්‍යුත්ගාමක බලය'],
        text: [
          'Zn oxidizes at the negative anode. Electrons travel through the wire to the positive copper cathode where Cu²⁺ is reduced. Salt bridge anions migrate towards the zinc side and cations towards copper. The open-circuit voltage equals the cathode reduction potential minus the anode reduction potential.',
          'ඍණ ඇනෝඩයේ Zn ඔක්සිකරණය වේ. ඉලෙක්ට්‍රෝන කම්බියෙන් ධන තඹ කැතෝඩයට ගොස් Cu²⁺ ඔක්සිහරණය කරයි. ලවණ සේතුවේ ඇනායන සින්ක් දෙසටත් කැටායන තඹ දෙසටත් යයි. විවෘත පරිපථ විභවයට කැතෝඩ ඔක්සිහරණ විභවයෙන් ඇනෝඩ ඔක්සිහරණ විභවය අඩු කරන්න.',
        ],
        example: 'Zn(s) / Zn²⁺(aq) ‖ Cu²⁺(aq) / Cu(s)  •  E°cell = +0.34 − (−0.76) = +1.10 V',
      },
      {
        code: '13.3',
        title: ['Electrochemical series and cells', 'විද්‍යුත් රසායනික ශ්‍රේණිය හා කෝෂ'],
        text: [
          'A more positive reduction potential indicates a stronger oxidant under standard conditions. Do not multiply potentials when balancing electrons. Highly reactive metals such as Na require molten salt electrolysis. The Leclanché dry cell uses Zn and MnO₂. In a rechargeable lead accumulator both plates form lead sulfate on discharge.',
          'වැඩි ධන සම්මත ඔක්සිහරණ විභවය ප්‍රබල ඔක්සිකාරකයක් දක්වයි. ඉලෙක්ට්‍රෝන තුලනයේදී විභව ගුණ නොකරන්න. Na වැනි සක්‍රිය ලෝහ සඳහා විලීන ලවණ විද්‍යුත් විච්ඡේදනය අවශ්‍යයි. ලෙක්ලාන්ෂේ වියළි කෝෂය Zn හා MnO₂ යොදාගනී. ඊයම් සංචායකය විසර්ජනයේදී තහඩු දෙකේම ඊයම් සල්ෆේට් සෑදේ.',
        ],
        example: 'Pb + PbO₂ + 2H₂SO₄ ⇌ 2PbSO₄ + 2H₂O',
      },
      {
        code: '13.3',
        title: ['Predicting a displacement reaction', 'විස්ථාපන ප්‍රතික්‍රියාවක් පුරෝකථනය'],
        text: [
          'The Ag⁺/Ag potential is +0.80 V and Cu²⁺/Cu is +0.34 V. Silver ions are more easily reduced. Copper metal supplies two electrons, so two silver ions react. A positive standard cell potential indicates a thermodynamically favourable change under standard conditions. It gives no measure of reaction speed.',
          'Ag⁺/Ag විභවය +0.80 V ද Cu²⁺/Cu විභවය +0.34 V ද වේ. රිදී අයන වඩා පහසුවෙන් ඔක්සිහරණය වේ. තඹ පරමාණුවකින් ඉලෙක්ට්‍රෝන දෙකක් ලැබෙන බැවින් රිදී අයන දෙකක් ප්‍රතික්‍රියා කරයි. ධන සම්මත කෝෂ විභවයකින් එම තත්ත්ව යටතේ වෙනස තාපගතිකව හිතකර බව පෙන්වයි. එයින් ප්‍රතික්‍රියා වේගය නොකියවේ.',
        ],
        example: 'Cu + 2Ag⁺ → Cu²⁺ + 2Ag  •  E°cell = 0.80 − 0.34 = +0.46 V',
      },
      {
        code: '13.4',
        title: ['Electrolysis products', 'විද්‍යුත් විච්ඡේදන ඵල'],
        text: [
          'An external supply drives reduction at the negative cathode and oxidation at the positive anode. Molten NaCl gives Na and Cl₂. Concentrated brine with inert electrodes gives H₂, Cl₂ and NaOH. With aqueous sodium sulfate and inert electrodes water gives twice as much hydrogen as oxygen by volume.',
          'බාහිර සැපයුමෙන් ඍණ කැතෝඩයේ ඔක්සිහරණයත් ධන ඇනෝඩයේ ඔක්සිකරණයත් සිදු වේ. විලීන NaCl මගින් Na හා Cl₂ ලැබේ. නිෂ්ක්‍රිය ඉලෙක්ට්‍රෝඩ සමග සාන්ද්‍ර ලුණු දියරයෙන් H₂, Cl₂ හා NaOH ලැබේ. ජලීය සෝඩියම් සල්ෆේට් හා නිෂ්ක්‍රිය ඉලෙක්ට්‍රෝඩ සමග ජලයෙන් ඔක්සිජන් මෙන් දෙගුණයක හයිඩ්‍රජන් පරිමාවක් ලැබේ.',
        ],
        example: '2H₂O + 2e⁻ → H₂ + 2OH⁻  •  2Cl⁻ → Cl₂ + 2e⁻  •  2H₂O → 2H₂ + O₂',
      },
      {
        code: '13.4',
        title: ['Copper electrodes and Faraday law', 'තඹ ඉලෙක්ට්‍රෝඩ හා ෆැරඩේ නියමය'],
        text: [
          'In CuSO₄ with copper electrodes, copper dissolves at the anode as it plates at the cathode. A platinum anode gives oxygen instead and the blue colour fades. Divide charge by Faraday constant to find moles of electrons, then divide by electrons per ion. Assume all current deposits copper.',
          'CuSO₄ හි තඹ ඉලෙක්ට්‍රෝඩ සමග කැතෝඩයේ තඹ තැන්පත් වන අතර ඇනෝඩයේ තඹ දිය වේ. ප්ලැටිනම් ඇනෝඩයක ඔක්සිජන් ලැබී නිල් පැහැය අඩු වේ. ආරෝපණය ෆැරඩේ නියතයෙන් බෙදා ඉලෙක්ට්‍රෝන මවුල සොයා එක් අයනයකට අවශ්‍ය ඉලෙක්ට්‍රෝන ගණනින් බෙදන්න. මුළු ධාරාවම තඹ තැන්පත් කිරීමට වැය වේ යැයි ගන්න.',
        ],
        example: 'Q = It  •  F ≈ 96 485 C mol⁻¹  •  Cu²⁺ + 2e⁻ → Cu  •  m = MIt/(2F)',
      },
    ],
    question: [
      'What mass of Cu deposits at 2.00 A for 965 s if M = 63.5 g mol⁻¹ and efficiency is 100%?',
      '2.00 A ධාරාවක් 965 s ගලා ගිය විට M = 63.5 g mol⁻¹ හා කාර්යක්ෂමතාව 100% නම් තැන්පත් වන තඹ ස්කන්ධය කීයද?',
    ],
    answer: [
      '1930 C gives about 0.0200 mol electrons. Copper needs two per ion, so 0.0100 mol or 0.635 g deposits.',
      '1930 C මගින් ඉලෙක්ට්‍රෝන මවුල 0.0200 පමණ ලැබේ. එක් අයනයකට දෙකක් අවශ්‍ය නිසා මවුල 0.0100 හෙවත් 0.635 g තැන්පත් වේ.',
    ],
  },
  {
    number: 14,
    grade: 13,
    title: ['Industrial chemistry and environmental pollution', 'කාර්මික රසායනය හා පරිසර දූෂණය'],
    topics: [
      {
        code: '14.1',
        title: ['Raw materials and bittern', 'අමුද්‍රව්‍ය හා මව් ද්‍රාවණය'],
        text: [
          'Compare purity, availability, transport, energy cost, waste and market before selecting a process. Bittern left after salt crystallization contains Mg²⁺. Lime precipitates the hydroxide. Conversion to anhydrous MgCl₂ followed by molten electrolysis gives light magnesium for alloys.',
          'ක්‍රමය තෝරාගැනීමට පෙර සංශුද්ධතාව, සැපයුම, ප්‍රවාහනය, බලශක්ති වියදම, අපද්‍රව්‍ය හා වෙළෙඳපොළ සසඳන්න. ලුණු ස්ඵටිකීකරණයෙන් පසු මව් ද්‍රාවණයේ Mg²⁺ ඇත. හුණු මගින් හයිඩ්‍රොක්සයිඩය අවක්ෂේප වේ. නිර්ජල MgCl₂ බවට හරවා විලීන විද්‍යුත් විච්ඡේදනයෙන් මිශ්‍ර ලෝහ සඳහා සැහැල්ලු Mg ලැබේ.',
        ],
        example: 'Mg²⁺ + 2OH⁻ → Mg(OH)₂  •  MgCl₂(l) → Mg(l) + Cl₂(g)',
      },
      {
        code: '14.1',
        title: ['Membrane cell and soap', 'පටල කෝෂය හා සබන්'],
        text: [
          'A cation-selective membrane lets Na⁺ cross while keeping chlorine away from hydroxide. NaOH from brine hydrolyses fats to glycerol and sodium salts of fatty acids. A soap tail enters grease and the ionic head faces water. Calcium forms insoluble scum, reducing lather.',
          'කැටායන තෝරා ගන්නා පටලයෙන් Na⁺ ගමන් කරන අතර ක්ලෝරීන් හා හයිඩ්‍රොක්සයිඩ වෙන් වේ. ලුණු දියරයෙන් ලැබෙන NaOH මේද ජල විච්ඡේදනය කර ග්ලිසරෝල් හා මේද අම්ල සෝඩියම් ලවණ සාදයි. සබන් වලිගය තෙලටත් අයනික හිස ජලයටත් යොමු වේ. කැල්සියම් අද්‍රාව්‍ය මණ්ඩි සාදා පෙන අඩු කරයි.',
        ],
        example: '2NaCl + 2H₂O → 2NaOH + Cl₂ + H₂  •  (RCOO)₃C₃H₅ + 3NaOH → C₃H₅(OH)₃ + 3RCOONa',
      },
      {
        code: '14.1',
        title: ['Solvay process', 'සොල්වේ ක්‍රමය'],
        text: [
          'Carbon dioxide in ammoniated brine precipitates relatively insoluble NaHCO₃. Heating it gives sodium carbonate for glass and returns CO₂. Limestone supplies CO₂ and lime. Slaked lime recovers ammonia from ammonium chloride. Calcium chloride remains as a by-product.',
          'ඇමෝනියා සහිත ලුණු දියරයට CO₂ එක් කළ විට අඩු ද්‍රාව්‍ය NaHCO₃ අවක්ෂේප වේ. රත් කිරීමෙන් වීදුරු සඳහා සෝඩියම් කාබනේට් හා නැවත CO₂ ලැබේ. හුණුගල් CO₂ හා හුණු සපයයි. නිවූ හුණු මගින් ඇමෝනියම් ක්ලෝරයිඩයෙන් ඇමෝනියා නැවත ලැබේ. අතුරු ඵලය කැල්සියම් ක්ලෝරයිඩයයි.',
        ],
        example: 'NaCl + NH₃ + CO₂ + H₂O → NaHCO₃ + NH₄Cl  •  2NaHCO₃ → Na₂CO₃ + CO₂ + H₂O',
      },
      {
        code: '14.2',
        title: ['Haber and Ostwald processes', 'හේබර් හා ඔස්ට්වල්ඩ් ක්‍රම'],
        text: [
          'Exothermic ammonia synthesis favours high pressure and low temperature. A moderate temperature and iron catalyst give a useful rate. Cooling separates NH₃ and unused gases return. In Ostwald production platinum–rhodium catalyses ammonia oxidation to NO. Air oxidizes NO to NO₂, which is absorbed in water to make nitric acid for fertilizers.',
          'තාපදායක ඇමෝනියා සංස්ලේෂණයට අධි පීඩනය හා අඩු උෂ්ණත්වය හිතකරයි. මධ්‍යස්ථ උෂ්ණත්වය හා යකඩ උත්ප්‍රේරකය ප්‍රමාණවත් වේගයක් දෙයි. සිසිල් කර NH₃ වෙන් කර ඉතිරි වායු යළි යවයි. ඔස්ට්වල්ඩ් ක්‍රමයේ Pt–Rh මත ඇමෝනියා NO බවට ඔක්සිකරණය වේ. වාතයෙන් NO₂ වී ජලයට අවශෝෂණයෙන් පොහොර සඳහා නයිට්‍රික් අම්ලය ලැබේ.',
        ],
        example:
          'N₂ + 3H₂ ⇌ 2NH₃  •  4NH₃ + 5O₂ → 4NO + 6H₂O  •  2NO + O₂ → 2NO₂  •  3NO₂ + H₂O → 2HNO₃ + NO',
      },
      {
        code: '14.2',
        title: ['Contact process', 'ස්පර්ශ ක්‍රමය'],
        text: [
          'Purified SO₂ is reversibly oxidized over V₂O₅. Cooling favours SO₃ but slows conversion. Around 450 °C balances rate and yield. Absorption in concentrated sulfuric acid forms oleum, avoiding the acid mist from direct water absorption. Dilution supplies sulfuric acid used in fertilizers.',
          'පිරිසිදු SO₂, V₂O₅ මත ප්‍රතිවර්ත්‍යව ඔක්සිකරණය වේ. සිසිලනය SO₃ ට හිතකර නමුත් වේගය අඩු කරයි. 450 °C පමණදී වේගය හා අස්වැන්න සමබර වේ. ජලයට සෘජුව එක් කිරීමේ අම්ල මීදුම වළක්වා සාන්ද්‍ර සල්ෆියුරික් අම්ලයේ අවශෝෂණයෙන් ඔලියම් සාදයි. තනුක කර පොහොර සඳහා අම්ලය ලබා ගනී.',
        ],
        example: '2SO₂ + O₂ ⇌ 2SO₃  •  SO₃ + H₂SO₄ → H₂S₂O₇  •  H₂S₂O₇ + H₂O → 2H₂SO₄',
      },
      {
        code: '14.3',
        title: ['Blast furnace and rutile', 'ධාරා ඌෂ්මකය හා රූටයිල්'],
        text: [
          'Coke supplies heat and CO which reduces iron oxide. Limestone yields CaO that removes silica as molten slag. For white TiO₂ pigment, rutile is converted to volatile TiCl₄ using carbon and chlorine. Distillation separates impurities, then oxidation returns pure TiO₂ and recycles chlorine.',
          'කෝක් තාපය හා යකඩ ඔක්සයිඩය ඔක්සිහරණය කරන CO සපයයි. හුණුගලෙන් ලැබෙන CaO සිලිකා ද්‍රව ලෝ බොර ලෙස ඉවත් කරයි. සුදු TiO₂ වර්ණකයට රූටයිල් කාබන් හා ක්ලෝරීන් මගින් වාෂ්පශීලී TiCl₄ බවට හරවයි. ආසවනයෙන් අපද්‍රව්‍ය වෙන් කර ඔක්සිකරණයෙන් පිරිසිදු TiO₂ හා යළි භාවිතයට ක්ලෝරීන් ලැබේ.',
        ],
        example: 'Fe₂O₃ + 3CO → 2Fe + 3CO₂  •  CaO + SiO₂ → CaSiO₃  •  TiCl₄ + O₂ → TiO₂ + 2Cl₂',
      },
      {
        code: '14.4',
        title: ['Addition and condensation polymers', 'ආකලන හා ඝනීභවන බහුඅවයවක'],
        text: [
          'Opening alkene π bonds gives addition polymers such as polythene, PVC, polystyrene and PTFE. In condensation, bifunctional monomers form ester links in polyesters or amide links in nylon, releasing small molecules. Cross-linked Bakelite sets irreversibly. Plasticizers increase flexibility.',
          'ඇල්කීන π බන්ධන විවෘත වීමෙන් පොලිතීන්, PVC, පොලිස්ටයිරීන් හා PTFE වැනි ආකලන බහුඅවයවක ලැබේ. ඝනීභවනයේදී ද්විකාර්ය ඒකක කුඩා අණු පිට කර පොලියෙස්ටරවල එස්ටර හා නයිලෝන්වල ඇමයිඩ සන්ධි සාදයි. හරස් බැඳි බේක්ලයිට් ආපසු මෘදු නොවේ. සුනම්‍යකාරක නම්‍යතාව වැඩි කරයි.',
        ],
        example: 'nCH₂=CHCl → [–CH₂–CHCl–]ₙ  •  –COO–  •  –CONH–',
      },
      {
        code: '14.4',
        title: ['Natural rubber', 'ස්වාභාවික රබර්'],
        text: [
          'Natural rubber consists mainly of cis-1,4-polyisoprene. Charged latex particles repel. Acid destabilizes the dispersion and causes coagulation, whereas ammonia preserves latex. Sulphur crosslinks formed during vulcanization limit sliding between chains and improve elastic recovery.',
          'ස්වාභාවික රබර් ප්‍රධානව සිස්-1,4-පොලිඅයිසොප්‍රීන්ය. ආරෝපිත කිරි අංශු විකර්ෂණය වේ. අම්ලයෙන් විසරණය අස්ථායී වී කැටි ගැසේ. ඇමෝනියා රබර් කිරි රැක ගනී. වල්කනීකරණයේ සල්ෆර් හරස් සන්ධි දාම ලිස්සා යෑම අඩු කර ප්‍රත්‍යාස්ථතාව වැඩි කරයි.',
        ],
        example: 'nCH₂=C(CH₃)CH=CH₂ → [–CH₂–C(CH₃)=CH–CH₂–]ₙ',
      },
      {
        code: '14.5',
        title: ['Ethanol, vinegar and biodiesel', 'එතනෝල්, විනාකිරි හා ජෛව ඩීසල්'],
        text: [
          'Fermentation converts glucose to ethanol and CO₂. Aerobic oxidation converts ethanol to ethanoic acid. Titrate diluted vinegar with standard NaOH in a 1 to 1 ratio and correct for dilution. Transesterification exchanges the glycerol part of a vegetable oil for short alkyl groups to produce biodiesel and glycerol.',
          'පැසීමෙන් ග්ලූකෝස් එතනෝල් හා CO₂ බවට හැරේ. ස්වායු ඔක්සිකරණයෙන් එතනෝල් එතනොයික් අම්ලය වේ. තනුක විනාකිරි සම්මත NaOH සමග එකට එක අනුපාතයෙන් අනුමාපනය කර තනුක සාධකය යොදන්න. එස්ටර හුවමාරුවේදී ශාක තෙල්වල ග්ලිසරෝල් කොටස කෙටි ඇල්කයිල් කාණ්ඩවලින් ප්‍රතිස්ථාපනය වී ජෛව ඩීසල් හා ග්ලිසරෝල් ලැබේ.',
        ],
        example: 'C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂  •  C₂H₅OH + O₂ → CH₃COOH + H₂O',
      },
      {
        code: '14.5',
        title: ['Steam distillation of cinnamon oil', 'කුරුඳු තෙල් හුමාල ආසවනය'],
        text: [
          'For immiscible water and oil each liquid contributes its own vapour pressure. The sum reaches atmospheric pressure below the boiling point of either pure component. This limits heat damage to essential oils. On condensation two liquid layers can be separated.',
          'අමිශ්‍ර ජලය හා තෙල් වෙන වෙනම වාෂ්ප පීඩන ලබා දෙයි. එකතුව වායුගෝල පීඩනයට ළඟා වන්නේ පිරිසිදු ද්‍රව දෙකේම තාපාංකවලට පහළිනි. එමගින් සගන්ධ තෙල්වල තාප හානි අඩු වේ. ඝනීභවනයෙන් ද්‍රව ස්තර දෙක වෙන් කළ හැක.',
        ],
        example: 'p(total) = p°(water) + p°(oil)',
      },
      {
        code: '14.6',
        title: ['Monitoring pollution', 'දූෂණය මැනීම'],
        text: [
          'Track CO, nitrogen and sulphur oxides, hydrocarbons and particles in air. In water, turbidity measures light scattering, conductivity reflects mobile ions and hardness mainly reflects Ca²⁺ and Mg²⁺. Include pH and temperature. Persistent metals in industrial waste can accumulate in soil and food chains.',
          'වාතයේ CO, නයිට්‍රජන් හා සල්ෆර් ඔක්සයිඩ, හයිඩ්‍රොකාබන හා අංශු මනින්න. ජලයේ ආවිලතාව ආලෝක විසිරීමත් සන්නායකතාව ජංගම අයනත් කඨිනත්වය ප්‍රධානව Ca²⁺ හා Mg²⁺ ත් දක්වයි. pH හා උෂ්ණත්වය ද සලකන්න. කාර්මික අපද්‍රව්‍යවල ලෝහ පස හා ආහාර දාමවල එක්රැස් විය හැක.',
        ],
        example: 'CO · NOₓ · SOₓ · PM₂.₅  •  Cd · Pb · Hg · As',
      },
      {
        code: '14.7',
        title: ['Acid rain and photochemical smog', 'අම්ල වැසි හා ප්‍රකාශ රසායනික ධූමිකාව'],
        text: [
          'Oxidation of SO₂ and nitrogen oxides produces acids in rainwater. Limestone neutralizes acidity but is eroded. In sunlight NO₂ splits, and atomic oxygen combines with O₂. Reactions involving volatile organic compounds allow ground-level ozone to build up. Reducing fuel sulphur and exhaust emissions tackles the sources.',
          'SO₂ හා නයිට්‍රජන් ඔක්සයිඩ ඔක්සිකරණයෙන් වැසි ජලයේ අම්ල සෑදේ. හුණුගල් ආම්ලිකතාව උදාසීන කරමින් ඛාදනය වේ. හිරු එළියේ NO₂ බිඳී පරමාණුක O, O₂ සමග එක් වේ. වාෂ්පශීලී කාබනික සංයෝග සහභාගීවීමෙන් බිම් මට්ටමේ ඕසෝන් රැස් වේ. ඉන්ධන සල්ෆර් හා පිටාර විමෝචන අඩු කිරීමෙන් මූලාශ්‍ර පාලනය වේ.',
        ],
        example: '2SO₂ + O₂ + 2H₂O → 2H₂SO₄  •  NO₂ + hν → NO + O  •  O + O₂ + M → O₃ + M',
      },
      {
        code: '14.7',
        title: ['Ozone depletion and warming', 'ඕසෝන් ක්ෂය වීම හා උණුසුම ඉහළ යාම'],
        text: [
          'Stratospheric ozone absorbs ultraviolet light. UV can release chlorine radicals from CFCs. Regenerated chlorine destroys many ozone molecules. Greenhouse warming has a different mechanism. Increasing CO₂ and CH₄ increases absorption and re-emission of outgoing infrared radiation.',
          'ස්තරගෝලයේ ඕසෝන් පාරජම්බුල කිරණ උරා ගනී. එම කිරණින් CFC වලින් ක්ලෝරීන් මුක්ත ඛණ්ඩ පිට වේ. නැවත සෑදෙන ඛණ්ඩ ඕසෝන් අණු රැසක් බිඳියි. හරිතාගාර උණුසුම වෙනත් යාන්ත්‍රණයකි. CO₂ හා CH₄ වැඩි වීමෙන් පිටවන අධෝරක්ත කිරණ අවශෝෂණය හා යළි විමෝචනය වැඩි වේ.',
        ],
        example: 'Cl• + O₃ → ClO• + O₂  •  ClO• + O → Cl• + O₂',
      },
      {
        code: '14.8',
        title: ['Water quality and Winkler analysis', 'ජලයේ ගුණාත්මකභාවය හා වින්ක්ලර් විශ්ලේෂණය'],
        text: [
          'Excess nitrate and phosphate cause algal blooms. Decomposition consumes dissolved oxygen (DO). Hot discharges lower oxygen solubility. Chemical oxygen demand (COD) estimates the oxygen equivalent of oxidizable waste. In the Winkler method oxygen oxidizes manganese species. Acidified iodide then releases iodine measured by thiosulfate.',
          'අතිරික්ත නයිට්‍රේට් හා පොස්ෆේට් නිසා ඇල්ගී අධිකව වැඩේ. වියෝජනය දියවූ ඔක්සිජන් (DO) වැය කරයි. උණු අපජලය ඔක්සිජන් ද්‍රාව්‍යතාව අඩු කරයි. රසායනික ඔක්සිජන් ඉල්ලුම (COD) ඔක්සිකරණය කළ හැකි අපද්‍රව්‍යවල ඔක්සිජන් සමතුල්‍යය මනී. වින්ක්ලර් ක්‍රමයේ O₂ මැංගනීස් විශේෂ ඔක්සිකරණය කරයි. ආම්ලික අයඩයිඩයෙන් ලැබෙන අයඩීන් තයෝසල්ෆේට් මගින් මනී.',
        ],
        example: '1 mol O₂ ≡ 2 mol I₂ ≡ 4 mol S₂O₃²⁻  •  DO (mg L⁻¹) = 8000 × n(S₂O₃²⁻)/V(L)',
      },
      {
        code: '14.8',
        title: ['Comparing water samples', 'ජල සාම්පල සැසඳීම'],
        text: [
          'An upstream sample has DO of 8 mg L⁻¹ and a downstream sample has 3 mg L⁻¹. Check temperature and flow before attributing the drop to an effluent. A rise in COD suggests more oxidizable matter, including dissolved residues from latex processing. Settling removes suspended material. Dissolved metals and organic waste require additional treatment before discharge.',
          'ගඟක ඉහළ ස්ථානයක DO අගය 8 mg L⁻¹ ද පහළ ස්ථානයක 3 mg L⁻¹ ද වේ. පහළ යාමට හේතුව අපජලය යැයි නිගමනයට පෙර උෂ්ණත්වය හා ප්‍රවාහය සසඳන්න. COD ඉහළ යාමෙන් රබර් කිරි සැකසීමේ ද්‍රාව්‍ය අපද්‍රව්‍ය වැනි ඔක්සිකරණය කළ හැකි ද්‍රව්‍ය වැඩි බව පෙනේ. අවසාදනයෙන් ඉවත් වන්නේ අවලම්බිත ද්‍රව්‍යය. ද්‍රාව්‍ය ලෝහ හා කාබනික අපද්‍රව්‍ය සඳහා බැහැර කිරීමට පෙර අමතර පිරිපහදුවක් අවශ්‍යය.',
        ],
        example: 'ΔDO = 3 − 8 = −5 mg L⁻¹  •  (5 / 8) × 100% = 62.5%',
      },
    ],
    question: [
      'A 200 mL water sample corresponds to 8.00 mL of 0.0250 M thiosulfate. Find DO.',
      'ජල සාම්පලය 200 mL ට 0.0250 M තයෝසල්ෆේට් 8.00 mL අනුරූප වේ. DO කීයද?',
    ],
    answer: [
      '0.00800 × 0.0250 = 0.000200 mol thiosulfate. Divide by four and multiply by 32 000 mg mol⁻¹ to get 1.60 mg O₂ in 0.200 L, or 8.00 mg L⁻¹.',
      'තයෝසල්ෆේට් මවුල 0.00800 × 0.0250 = 0.000200 යි. හතරෙන් බෙදා 32 000 න් ගුණ කළ විට 0.200 L හි O₂ 1.60 mg යි. එනම් 8.00 mg L⁻¹ යි.',
    ],
  },
]
