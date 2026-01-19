export enum ObjectType {
  DESK = 'DESK',
  CHAIR = 'CHAIR',
  BLACKBOARD = 'BLACKBOARD',
  WINDOW = 'WINDOW',
  BOOKSHELF = 'BOOKSHELF',
  JERRYCAN = 'JERRYCAN', // Common water container
  CHART = 'CHART', // Wall poster
  BOOK = 'BOOK',
  STATIONERY = 'STATIONERY',
  TEACHER_DESK = 'TEACHER_DESK',
  DOOR = 'DOOR'
}

export interface Vector3 {
  x: number;
  y: number;
  z: number;
}

export interface SceneObject {
  id: string;
  type: ObjectType;
  position: Vector3;
  rotation: Vector3; // Euler angles in degrees
  scale: Vector3;
  color: string;
  description?: string;
}

export interface SceneLayout {
  objects: SceneObject[];
  ambientLightIntensity: number;
  sunPosition: Vector3;
  wallColor: string;
  floorColor: string;
}
