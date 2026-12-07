export interface AvatarContexteType {
  avatar: string | null;
  sauvegarderAvatar: (userId?: string) => Promise<any>;
  enregistrerUri: (uri: string) => void;
};