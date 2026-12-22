import { describe, expect, it } from 'vitest';
import { toolsService } from '@optimizely-opal/opal-tool-ocp-sdk/dist/service/Service';
import './functions/OpalToolFunction';

interface RegisteredTool {
  name: string;
  toJSON(): Record<string, unknown>;
}

/**
 * Importing the module above runs its @tool decorators, which register every tool
 * with the SDK's global toolsService. Read the registry back to check what /discovery publishes.
 */
const registeredTools = (): RegisteredTool[] =>
  Array.from((toolsService as unknown as { functions: Map<string, RegisteredTool> }).functions.values());

describe('HIPAA compliance', () => {
  const tools = registeredTools().map((t): [string, RegisteredTool] => [t.name, t]);

  it('should register all 2 tools', () => {
    expect(tools.length).toBe(2);
  });

  it.each(tools)('%s should publish hipaa_compliant: false in discovery', (_name, tool) => {
    expect(tool.toJSON().hipaa_compliant).toBe(false);
  });
});
