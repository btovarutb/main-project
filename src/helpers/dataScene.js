import * as images from "../images";

const createHotspot = ({
  pitch,
  yaw,
  cssClass,
  scene,
  previewImage,
  label,
}) => ({
  type: "custom",
  pitch,
  yaw,
  cssClass,
  ...(scene && { scene }),
  ...(previewImage || scene
    ? { previewImage: previewImage || images?.[scene] }
    : {}),
  label: label || (scene ? `Ir a ${scene}` : undefined),
});

const Scene = {
  insideOne: {
    title: "interior uno",
    image: images.insideOne,
    pitch: -1.22,
    yaw: 1.17,
    hotSpots: {
      caja1: createHotspot({
        pitch: 18.28,
        yaw: 40.12,
        cssClass: "hotSpotElement",
      }),
      caja2: createHotspot({
        pitch: 25.77,
        yaw: 159.3,
        cssClass: "hotSpotElement",
      }),
      cajaroja: createHotspot({
        pitch: 26.05,
        yaw: 98.77,
        cssClass: "hotSpotElement",
        previewImage: images.insideTwo,
      }),
      nextScene: createHotspot({
        pitch: -14.6,
        yaw: 0.5,
        cssClass: "moveScene",
        scene: "insideTwo",
        previewImage: images.insideTwo,
        label: "Ir al costado babor",
      }),
      nextScene1: createHotspot({
        pitch: -9.46,
        yaw: 179.2,
        cssClass: "moveScene",
        scene: "insideThree",
        previewImage: images.insideTwo,
        label: "Ir al costado babor",
      }),
    },
  },

  insideTwo: {
    title: "interior dos",
    image: images.insideTwo,
    pitch: -0.85,
    yaw: -8.3,
    hotSpots: {
      nextScene: createHotspot({
        pitch: -31.3,
        yaw: 29.4,
        cssClass: "moveScene",
        scene: "insideFive",
      }),
      nextScene1: createHotspot({
        pitch: -29.3,
        yaw: -59.9,
        cssClass: "moveScene",
        scene: "insideFour",
      }),
      nextScene2: createHotspot({
        pitch: 11.96,
        yaw: -178.1,
        cssClass: "moveScene",
        scene: "insideOne",
      }),
      nextScene3: createHotspot({
        pitch: -6.95,
        yaw: -150,
        cssClass: "moveScene",
        scene: "insideEleven",
      }),
    },
  },

  insideThree: {
    title: "interior tres",
    image: images.insideThree,
    pitch: -8.7,
    yaw: -173,
    hotSpots: {
      nextScene: createHotspot({
        pitch: 5.0,
        yaw: 30.0,
        cssClass: "moveScene",
        scene: "insideOne",
        previewImage: images.insideOne,
        label: "Ir al costado babor",
      }),
      nextScene1: createHotspot({
        pitch: -28.79,
        yaw: 179,
        cssClass: "moveScene",
        scene: "insideEight",
      }),
      nextScene2: createHotspot({
        pitch: -48.5,
        yaw: 136,
        cssClass: "moveScene",
        scene: "insideTen",
      }),
      nextScene3: createHotspot({
        pitch: -43.1,
        yaw: -135,
        cssClass: "moveScene",
        scene: "insideTwelve",
      }),
    },
  },

  insideFour: {
    title: "interior cuatro",
    image: images.insideFour,
    pitch: 18.3,
    yaw: 40.12,
    hotSpots: {
      nextScene: createHotspot({
        pitch: 25.5,
        yaw: 141.7,
        cssClass: "moveScene",
        scene: "insideTwo",
      }),
      nextScene1: createHotspot({
        pitch: -0.61,
        yaw: 105.9,
        cssClass: "moveScene",
        scene: "insideFive",
      }),
      nextScene2: createHotspot({
        pitch: -8.13,
        yaw: -138.0,
        cssClass: "moveScene",
        scene: "insideSeven",
      }),
    },
  },

  insideFive: {
    title: "interior cinco",
    image: images.insideFive,
    pitch: 17.7,
    yaw: 10.1,
    hotSpots: {
      nextScene: createHotspot({
        pitch: 22.4,
        yaw: -129,
        cssClass: "moveScene",
        scene: "insideTwo",
      }),
      nextScene1: createHotspot({
        pitch: -3.81,
        yaw: -89.0,
        cssClass: "moveScene",
        scene: "insideFour",
      }),
      nextScene2: createHotspot({
        pitch: -10.0,
        yaw: 155.5,
        cssClass: "moveScene",
        scene: "insideSix",
      }),
    },
  },

  insideSix: {
    title: "interior seis",
    image: images.insideSix,
    pitch: 2.34,
    yaw: -0.25,
    hotSpots: {
      nextScene1: createHotspot({
        pitch: -0.08,
        yaw: 163,
        cssClass: "moveScene",
        scene: "insideFive",
      }),
    },
  },

  insideSeven: {
    title: "interior siete",
    image: images.insideSeven,
    pitch: 9.42,
    yaw: 14.33,
    hotSpots: {
      nextScene: createHotspot({
        pitch: 0.65,
        yaw: -164.2,
        cssClass: "moveScene",
        scene: "insideFour",
      }),
    },
  },

  insideEight: {
    title: "interior ocho",
    image: images.insideEight,
    pitch: 11.7,
    yaw: 156,
    hotSpots: {
      nextScene: createHotspot({
        pitch: 27.6,
        yaw: 176,
        cssClass: "moveScene",
        scene: "insideThree",
      }),
      nextScene1: createHotspot({
        pitch: 7.6,
        yaw: -167,
        cssClass: "moveScene",
        scene: "insideTen",
      }),
      nextScene2: createHotspot({
        pitch: 7.22,
        yaw: 164,
        cssClass: "moveScene",
        scene: "insideNine",
      }),
      nextScene3: createHotspot({
        pitch: 19.33,
        yaw: 161,
        cssClass: "moveScene",
        scene: "insideTwelve",
      }),
      nextScene4: createHotspot({
        pitch: 4.82,
        yaw: 81.9,
        cssClass: "moveScene",
        scene: "insideThirteen",
      }),
    },
  },

  insideNine: {
    title: "interior nueve",
    image: images.insideNine,
    pitch: 3.09,
    yaw: 71.0,
    hotSpots: {
      nextScene: createHotspot({
        pitch: 1.02,
        yaw: -10.7,
        cssClass: "moveScene",
        scene: "insideTen",
      }),
      nextScene1: createHotspot({
        pitch: 1.45,
        yaw: 96.6,
        cssClass: "moveScene",
        scene: "insideEight",
      }),
      nextScene2: createHotspot({
        pitch: 59.53,
        yaw: -53.8,
        cssClass: "moveScene",
        scene: "insideThree",
      }),
    },
  },

  insideTen: {
    title: "interior diez",
    image: images.insideTen,
    pitch: 4.97,
    yaw: -111,
    hotSpots: {
      nextScene: createHotspot({
        pitch: 48.7,
        yaw: 57.4,
        cssClass: "moveScene",
        scene: "insideThree",
      }),
      nextScene1: createHotspot({
        pitch: -2.65,
        yaw: -88,
        cssClass: "moveScene",
        scene: "insideEight",
      }),
      nextScene2: createHotspot({
        pitch: 9.64,
        yaw: 36.1,
        cssClass: "moveScene",
        scene: "insideNine",
      }),
      nextScene3: createHotspot({
        pitch: -6.58,
        yaw: -132,
        cssClass: "moveScene",
        scene: "insideOne",
      }),
    },
  },

  insideEleven: {
    title: "interior once",
    image: images.insideEleven,
    pitch: 0.41,
    yaw: -141,
    hotSpots: {
      nextScene: createHotspot({
        pitch: -5.97,
        yaw: -113,
        cssClass: "moveScene",
        scene: "insideTwo",
      }),
      nextScene1: createHotspot({
        pitch: 36.4,
        yaw: -54.2,
        cssClass: "moveScene",
        scene: "insideOne",
      }),
    },
  },

  insideTwelve: {
    title: "interior doce",
    image: images.insideTwelve,
    pitch: 3.95,
    yaw: 156,
    hotSpots: {
      nextScene: createHotspot({
        pitch: -18.7,
        yaw: 159,
        cssClass: "moveScene",
        scene: "insideEight",
      }),
      nextScene1: createHotspot({
        pitch: 19.71,
        yaw: 54.7,
        cssClass: "moveScene",
        scene: "insideThree",
      }),
      nextScene2: createHotspot({
        pitch: -21,
        yaw: 84.4,
        cssClass: "moveScene",
        scene: "insideTen",
      }),
    },
  },

  insideThirteen: {
    title: "interior trece",
    image: images.insideThirteen,
    pitch: -1.05,
    yaw: 143,
    hotSpots: {
      nextScene: createHotspot({
        pitch: 30.5,
        yaw: -61.13,
        cssClass: "moveScene",
        scene: "insideEight",
      }),
      nextScene1: createHotspot({
        pitch: -3.49,
        yaw: 87.22,
        cssClass: "moveScene",
        scene: "insideFourteen",
      }),
      nextScene2: createHotspot({
        pitch: 2.91,
        yaw: -179,
        cssClass: "moveScene",
        scene: "insideSixteen",
      }),
    },
  },

  insideFourteen: {
    title: "interior catorce",
    image: images.insideFourteen,
    pitch: 3.95,
    yaw: 156,
    hotSpots: {
      nextScene: createHotspot({
        pitch: 8.35,
        yaw: -178,
        cssClass: "moveScene",
        scene: "insideThirteen",
      }),
      nextScene1: createHotspot({
        pitch: 25.8,
        yaw: -169,
        cssClass: "moveScene",
        scene: "insideEight",
      }),
      nextScene2: createHotspot({
        pitch: 31.69,
        yaw: 42.74,
        cssClass: "moveScene",
        scene: "insideFifteen",
      }),
    },
  },
  insideFifteen: {
    title: "interior quince",
    image: images.insideFifteen,
    pitch: -5.79,
    yaw: 33.6,
    hotSpots: {
      nextScene: createHotspot({
        pitch: -50.4,
        yaw: 0.5,
        cssClass: "moveScene",
        scene: "insideFourteen",
      }),
    },
  },

  insideSixteen: {
    title: "interior dieciséis",
    image: images.insideSixteen,
    pitch: -12.4,
    yaw: 99.35,
    hotSpots: {
      nextScene: createHotspot({
        pitch: 2.25,
        yaw: 133.3,
        cssClass: "moveScene",
        scene: "insideThirteen",
      }),
      nextScene1: createHotspot({
        pitch: 0.63,
        yaw: 82.4,
        cssClass: "moveScene",
        scene: "insideSeventeen",
      }),
    },
  },

  insideSeventeen: {
    title: "interior diecisiete",
    image: images.insideSeventeen,
    pitch: -12.4,
    yaw: 99.35,
    hotSpots: {
      nextScene: createHotspot({
        pitch: 2.25,
        yaw: 133.3,
        cssClass: "moveScene",
        scene: "insideEighteen",
      }),
      nextScene1: createHotspot({
        pitch: 4.35,
        yaw: 47.89,
        cssClass: "moveScene",
        scene: "insideNineteen",
      }),
    },
  },

  insideEighteen: {
    title: "interior dieciocho",
    image: images.insideEighteen,
    pitch: 0.58,
    yaw: 143.9,
    hotSpots: {
      nextScene: createHotspot({
        pitch: 2.25,
        yaw: 133.3,
        cssClass: "moveScene",
        scene: "insideSeventeen",
      }),
      nextScene1: createHotspot({
        pitch: -0.0831,
        yaw: -161.18,
        cssClass: "moveScene",
        scene: "insideNineteen",
      }),
    },
  },

  insideNineteen: {
    title: "interior diecinueve",
    image: images.insideNineteen,
    pitch: 1.72,
    yaw: -145,
    hotSpots: {
      nextScene: createHotspot({
        pitch: 4.53,
        yaw: 175.8,
        cssClass: "moveScene",
        scene: "insideEighteen",
      }),
      nextScene1: createHotspot({
        pitch: -3.43,
        yaw: -101,
        cssClass: "moveScene",
        scene: "insideSeventeen",
      }),
    },
  },
};

export default Scene;
