{
  inputs = {
    flake-utils.url = "github:numtide/flake-utils";
    nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";
  };

  outputs = { self, flake-utils, nixpkgs, ... }:
    flake-utils.lib.eachDefaultSystem (
      system: let
        pkgs = import nixpkgs { inherit system; };
        scaligera_site = pkgs.stdenvNoCC.mkDerivation {
          pname = "aps_scaligera_site";
          version = "0.1.0";

          src = ./.;

          buildPhase = ''
            ${pkgs.zola}/bin/zola build
          '';

          installPhase = ''
            cp -r public/ $out/
          '';
        };
      in {
        defaultPackage = scaligera_site;
        devShell = pkgs.mkShell {
          name = "aps_scaligera_site_devenv";
          packages = with pkgs; [
            zola
          ];
        };
      }
    );
}
