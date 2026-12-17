{
  description = "Exercism devshell";

  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";
    rust-overlay.url = "github:oxalica/rust-overlay";
    rust-overlay.inputs.nixpkgs.follows = "nixpkgs";
    rustowl.url = "github:nix-community/rustowl-flake";
  };

  outputs = { self, nixpkgs, rust-overlay, rustowl }:
    let
      system = "x86_64-linux";
      pkgs = import nixpkgs {
        inherit system;
        overlays = [ rust-overlay.overlays.default ];
      };
      rustToolchain = pkgs.rust-bin.nightly.latest.default.override {
        extensions = [ "rust-src" "rust-analyzer" "clippy" "rustfmt" ];
      };
      beam = pkgs.beamPackages;
      credo = beam.mixRelease (finalAttrs: {
        pname = "credo";
        version = "1.7.19";
        src = pkgs.fetchFromGitHub {
          owner = "rrrene";
          repo = "credo";
          tag = "v${finalAttrs.version}";
          hash = "sha256-GjZNMEGMxRHM8X5IIIAc91rnI5PwhJG6ZXh7/8rkf5I=";
        };
        mixFodDeps = beam.fetchMixDeps {
          pname = "mix-deps-credo";
          inherit (finalAttrs) src version;
          hash = "sha256-N7Rn9tmdTb9CAUWMNAyiQHz4quodHBy0sKu/dy1Thu8=";
        };
        escriptBinName = "credo";
      });
      verso = pkgs.buildDotnetGlobalTool {
        pname = "verso";
        version = "1.3.0";
        nugetName = "Verso.Cli";
        nugetHash = "sha256-wE5GvcG9wICCjyiiq+xatqAbiJ0wpjmdR5CYwWVxIdg=";
        dotnet-sdk = pkgs.dotnet-sdk_10;
        dotnet-runtime = pkgs.dotnet-sdk_10;
      };
      rustPackages = [
        rustToolchain
        pkgs.bacon
        rustowl.packages.${system}.default
      ];
      elixirPackages = [
        beam.elixir
        beam.erlang
        beam.expert
        credo
        pkgs.livebook
      ];
      haskellPackages = [
        pkgs.ghc
        pkgs.cabal-install
        pkgs.haskell-language-server
        pkgs.hlint
        pkgs.fourmolu
      ];
      ocamlPackages = with pkgs.ocamlPackages; [
        ocaml
        dune_3
        ocaml-lsp
        ocamlformat
        utop
      ];
    in
    {
      devShells.${system}.default = pkgs.mkShell {
        packages =
          rustPackages
          ++ elixirPackages
          ++ haskellPackages
          ++ ocamlPackages
          ++ [ pkgs.gleam verso pkgs.fantomas pkgs.bun pkgs.python3 ];
        RUSTFMT = "${rustToolchain}/bin/rustfmt";
      };
    };
}
