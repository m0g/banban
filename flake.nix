{
  description = "BanBan, a Kanban board";

  inputs.nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";

  outputs =
    { nixpkgs, ... }:
    let
      systems = [
        "aarch64-darwin"
        "aarch64-linux"
        "x86_64-linux"
      ];
      forAllSystems = f: nixpkgs.lib.genAttrs systems (system: f nixpkgs.legacyPackages.${system});
    in
    {
      devShells = forAllSystems (pkgs: {
        default = pkgs.mkShell {
          packages = [
            pkgs.nodejs_24
            pkgs.openssl
            pkgs.sqlite
            pkgs.python3 # node-gyp, when better-sqlite3 has no prebuilt binary
          ];

          # The engine downloaded by npm does not run on NixOS.
          # Keep its major version in sync with the prisma package.
          PRISMA_SCHEMA_ENGINE_BINARY = "${pkgs.prisma-engines_7}/bin/schema-engine";
        };
      });

      formatter = forAllSystems (pkgs: pkgs.nixfmt);
    };
}
