import 'reflect-metadata';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { UpdateWorkspaceDto } from './update-workspace.dto';

const errorsFor = async (plain: Record<string, unknown>) =>
  validate(plainToInstance(UpdateWorkspaceDto, plain));

describe('UpdateWorkspaceDto', () => {
  it('accepts a trash retention of 100 years', async () => {
    expect(await errorsFor({ trashRetentionDays: 36500 })).toHaveLength(0);
  });

  // the column is an integer: a larger value would fail the update with a 500
  it('rejects a trash retention above 100 years', async () => {
    const errors = await errorsFor({ trashRetentionDays: 36501 });
    expect(errors.map((e) => e.property)).toContain('trashRetentionDays');
  });
});
