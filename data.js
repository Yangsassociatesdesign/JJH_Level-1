var APP_DATA = {
  "scenes": [
    {
      "id": "0-reception-area",
      "name": "Reception Area",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.7584752951019205,
          "pitch": 0.497024132296918,
          "rotation": 3.141592653589793,
          "target": "1-lobby-area"
        },
        {
          "yaw": -2.326003370488827,
          "pitch": 0.09320775033463136,
          "rotation": 3.141592653589793,
          "target": "2-walkway"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-lobby-area",
      "name": "Lobby Area",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.3463831518661333,
          "pitch": 0.38620274884086214,
          "rotation": 15.707963267948973,
          "target": "0-reception-area"
        },
        {
          "yaw": -2.929073393239408,
          "pitch": 0.1930976631119492,
          "rotation": 3.141592653589793,
          "target": "2-walkway"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-walkway",
      "name": "Walkway",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.31865596527528517,
          "pitch": 0.16269892060006796,
          "rotation": 3.141592653589793,
          "target": "1-lobby-area"
        },
        {
          "yaw": 0.9322997606342867,
          "pitch": 0.11897861676028398,
          "rotation": 3.141592653589793,
          "target": "0-reception-area"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "JJH-Level 1",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": true,
    "viewControlButtons": true
  }
};
