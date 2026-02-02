export interface AppTheme {
  colors: {
    BlackBlue: string;
    BorderBlackBlue: (alpha?: number) => string;
  };

  typography: {
    fontFamily: {
      PTSans: string;
      Bebas: string;
    };
  };
}

export const theme: AppTheme = {
  colors: {
    BlackBlue: "rgba(66, 86, 122, 1)",
    BorderBlackBlue: (alpha = 1) => `rgba(66,86,122,${alpha})`,
  },

  typography: {
    fontFamily: {
      PTSans: "PT Sans, sans-serif",
      Bebas: "Bebas Neue, sans-serif",
    },
  },
};

declare module "styled-components" {
  export interface DefaultTheme extends AppTheme {
    _themeBrand?: never;
  }
}
