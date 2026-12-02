/**
 * IMAGE LIBRARY
 * ------------------------------------------------------------------
 * Every placeholder image on the site comes from this file.
 * To use your own photographs, replace a value with a local path
 * (e.g. '/images/hampi-cover.jpg' placed in /public/images) or any URL.
 *
 * Unsplash IDs below were verified to resolve. `img()` builds a
 * resized, compressed URL so each slot only downloads what it needs.
 */

const U = (id) => `unsplash:${id}`;

export function img(src, w = 1200) {
  if (!src) return '';
  if (src.startsWith('unsplash:')) {
    const id = src.slice(9);
    return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=72`;
  }
  return src; // local / custom URL — used as-is
}

export const IMG = {
  // ——— Portraits & editorial
  portraitViolet: U('1502823403499-6ccfcf4fb453'),
  portraitBlue: U('1534528741775-53994a69daeb'),
  portraitBlush: U('1531746020798-e6953c6e8e04'),
  portraitDark: U('1524504388940-b1c1722653e1'),
  portraitDenim: U('1488426862026-3ee34a7d66df'),
  portraitStripe: U('1544005313-94ddf0286df2'),
  portraitHat: U('1539571696357-5a69c17a67c6'),
  portraitCurls: U('1500917293891-ef795e70e1f6'),
  portraitWool: U('1485893086445-ed75865251e0'),
  portraitHair: U('1496440737103-cd596325d314'),
  fashionRed: U('1529139574466-a303027c1d8b'),
  fashionYellow: U('1515886657613-9f3515b0c78f'),
  fashionTeal: U('1509631179647-0177331693ae'),
  fashionShades: U('1469334031218-e382a71b716b'),
  fashionJacket: U('1520975954732-35dd22299614'),
  clothesNeutral: U('1558769132-cb1aea458c5e'),

  // ——— Abstract / 3D / texture
  waves3d: U('1618005182384-a83a8bd57fbe'),
  sphere3d: U('1618005198919-d3d4b5a92ead'),
  folds3d: U('1636955816868-fcb881e57954'),
  ribbon3d: U('1617791160505-6f00504e3519'),
  teal3d: U('1618172193622-ae2d025f4032'),
  blueWaves3d: U('1634017839464-5c339ebe3cb4'),
  purple3d: U('1620641788421-7a1c342ea42e'),
  inkSmoke: U('1541701494587-cb58502866ab'),
  marble: U('1557672172-298e090bd0f1'),
  fluidSwirl: U('1604871000636-074fa5117945'),
  fluidPink: U('1574169208507-84376144848b'),
  smokeDark: U('1567095761054-7a02e69e5c43'),
  gradientSoft: U('1579546929518-9e396f3cc809'),
  gradientDark: U('1614850523459-c2f4c699c52e'),
  gradientViolet: U('1635776062127-d379bfcba9f8'),
  gradientRed: U('1563089145-599997674d42'),
  blurColour: U('1550859492-d5da9d8e45f3'),
  darkTexture: U('1550684376-efcbd6e3f031'),
  paper: U('1516541196182-6bdb0516ed27'),
  paintAbstract: U('1531913764164-f85c52e6e654'),
  paintPink: U('1544967082-d9d25d867d66'),
  paintBrush: U('1513364776144-60967b0f800f'),
  seaPainting: U('1515405295579-ba7b45403062'),
  oldPainting: U('1578301978693-85fa9c0320b9'),
  colourCorridor: U('1502691876148-a84978e59af8'),
  darkCubes: U('1523961131990-5ea7c61b2107'),
  neonStreet: U('1519608487953-e999c86e7455'),

  // ——— Architecture & nature
  archWhite: U('1487958449943-2429e8be8625'),
  archCubes: U('1479839672679-a46483c0e7c8'),
  archMono: U('1511818966892-d7d671e672a2'),
  archBlue: U('1518005020951-eccb494ad742'),
  archGlass: U('1431576901776-e539bd916ba2'),
  archTowers: U('1486406146926-c627a92ad1ab'),
  cityAerial: U('1477959858617-67f85cf4f1df'),
  oceanAerial: U('1505142468610-359e7d316be0'),
  wave: U('1559827260-dc66d52bef19'),
  mountainsCloud: U('1506905925346-21bda4d32df4'),
  mountainsRed: U('1508739773434-c26b3d09e071'),
  milkyWay: U('1519681393784-d120267933ba'),
  fogForest: U('1482192596544-9eb780fc7f66'),
  valley: U('1470071459604-3b5ec3a7fe05'),
  desertRoad: U('1500530855697-b586d89ba3ee'),
  tree: U('1502082553048-f009c37129b9'),
  blossom: U('1462275646964-a0e3386b89fa'),
  succulent: U('1485955900006-10f4d324d411'),

  // ——— Objects / studio
  camera: U('1452587925148-ce544e77e70d'),
  galleryWall: U('1600210492486-724fe5c67fb0'),

  // ——— Project-specific
  hawaMahal: U('1477587458883-47145ed94245'),
  backwaterBoat: U('1590050752117-238cb0fb12b1'),
  goldenTemple: U('1514222134-b57cbb8ce073'),
  houseboat: U('1506461883276-594a12b11cf3'),
  swatches: U('1561070791-2526d30994b5'),

  chairYellow: U('1586023492125-27b2c045efd7'),
  sofaGreen: U('1555041469-a586c61ea9bc'),
  loungeChairs: U('1524758631624-e2822e304c36'),
  storeInterior: U('1600508774634-4e11d34730e2'),
  livingWarm: U('1618221195710-dd6b41faaea6'),
  livingWhite: U('1616486338812-3dadae4b4ace'),
  livingModern: U('1600607687939-ce8a6c25118c'),
  appLaptop: U('1545235617-9465d2a55698'),

  headphonesYellow: U('1505740420928-5e560c06d30e'),
  headphonesWhite: U('1546435770-a3e426bf472b'),
  headphonesStudio: U('1583394838336-acd977736f90'),
  headphonesClose: U('1484704849700-f032a568e944'),

  dashboard: U('1460925895917-afdab827c52f'),
  dashboardDark: U('1551288049-bebda4e38f71'),
  designTablet: U('1558655146-9f40138edfeb'),
  deskTop: U('1550439062-609e1531270e'),

  chessMono: U('1528819622765-d6bcf132f793'),
  chessWood: U('1529699211952-734e80c4d42b'),
  retroComputer: U('1550745165-9bc0b252726f'),
  arcade: U('1511512578047-dfb367046420'),
  controller: U('1493711662062-fa541adb3fc8'),
  gameOver: U('1579373903781-fd5c0c30c4cd'),
};
