import { describe, it, expect } from 'vitest';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

// The Gemini plugin is its own directory, so the Claude plugin's connector URL stays empty. It
// duplicates the skills it shares with the Claude plugin, and these tests keep the copies identical.

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const claudeDir = 'plugins/sana';
const geminiDir = 'plugins/sana-gemini';

const readBytes = (relativePath: string): Buffer => readFileSync(resolve(repoRoot, relativePath));
const readText = (relativePath: string): string => readBytes(relativePath).toString('utf8');
const readJson = <T>(relativePath: string): T => JSON.parse(readText(relativePath)) as T;
const skillNamesIn = (dir: string): string[] =>
  existsSync(resolve(repoRoot, dir, 'skills'))
    ? readdirSync(resolve(repoRoot, dir, 'skills')).sort()
    : [];

describe('the Gemini plugin', () => {
  const manifest = readJson<Record<string, unknown>>(`${geminiDir}/.gemini-plugin/plugin.json`);
  const mcp = readJson<{ mcpServers: Record<string, Record<string, unknown>> }>(
    `${geminiDir}/.mcp.json`
  );
  const server = mcp.mcpServers['Sana from Workday'] ?? {};
  const geminiSkills = skillNamesIn(geminiDir);
  const claudeSkills = skillNamesIn(claudeDir);

  describe('the skills', () => {
    it('are the Claude plugin skills except the onboard card', () => {
      expect(geminiSkills).toEqual(claudeSkills.filter((name) => name !== 'workday-onboard'));
    });

    it('leave out the onboard card', () => {
      expect(geminiSkills).not.toContain('workday-onboard');
    });

    it.each(geminiSkills)('keep %s identical to the Claude plugin copy', (name) => {
      expect(readText(`${geminiDir}/skills/${name}/SKILL.md`)).toBe(
        readText(`${claudeDir}/skills/${name}/SKILL.md`)
      );
    });
  });

  describe('the manifest', () => {
    it('lists each skill by path', () => {
      expect(manifest.skills).toEqual(geminiSkills.map((name) => `./skills/${name}/SKILL.md`));
    });

    it('points at the connector file', () => {
      expect(manifest.mcpServers).toBe('./.mcp.json');
    });

    it.each(['displayName', 'license', 'homepage', 'repository'])(
      'gives %s the same value as the Claude plugin',
      (field) => {
        const claude = readJson<Record<string, unknown>>(`${claudeDir}/.claude-plugin/plugin.json`);
        expect(manifest[field]).toBe(claude[field]);
      }
    );

    it('links the Gemini setup guide as its documentation', () => {
      expect(manifest.documentationUrl).toBe(
        'https://github.com/Workday/everywhere/blob/main/docs/gemini.md'
      );
    });

    it.each(['userConfig', 'interface'])('declares no %s', (field) => {
      expect(field in manifest).toBe(false);
    });

    it('is the only manifest, so no other host picks the plugin up', () => {
      expect(existsSync(resolve(repoRoot, geminiDir, '.claude-plugin'))).toBe(false);
    });
  });

  describe('the connector', () => {
    it('declares exactly one server, named "Sana from Workday"', () => {
      expect(Object.keys(mcp.mcpServers)).toEqual(['Sana from Workday']);
    });

    it('connects over HTTP', () => {
      expect(server.type).toBe('http');
    });

    it('uses the tenant URL pattern, whose <tenant> an admin replaces at setup', () => {
      expect(server.url).toBe('https://sana.we.myworkday.com/<tenant>/mcp');
    });

    it.each(['command', 'headers', 'oauth'])('carries no %s', (field) => {
      expect(field in server).toBe(false);
    });
  });

  describe('the files Gemini requires', () => {
    it('includes the README', () => {
      expect(existsSync(resolve(repoRoot, geminiDir, 'README.md'))).toBe(true);
    });

    it('explains the <tenant> placeholder in the README', () => {
      expect(readText(`${geminiDir}/README.md`)).toContain('`<tenant>`');
    });

    it('licenses the plugin like the repository', () => {
      expect(readText(`${geminiDir}/LICENSE`)).toBe(readText('LICENSE'));
    });

    it('records the current version in the changelog', () => {
      expect(readText(`${geminiDir}/CHANGELOG.md`)).toContain(`## ${String(manifest.version)}`);
    });

    it('ships the same logo as the Claude plugin', () => {
      expect(readBytes(`${geminiDir}/logo.png`).equals(readBytes(`${claudeDir}/logo.png`))).toBe(
        true
      );
    });
  });

  describe('the wording', () => {
    it.each([
      `${geminiDir}/.gemini-plugin/plugin.json`,
      `${geminiDir}/README.md`,
      'docs/gemini.md',
    ])('names no other host in %s', (path) => {
      expect(readText(path)).not.toMatch(/claude|cowork|chatgpt|copilot/i);
    });
  });
});
