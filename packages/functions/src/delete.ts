import { Resource } from "sst";
import { Util } from "@notas/core/util";
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import {
  DeleteCommand,
  GetCommand,
  DynamoDBDocumentClient,
} from "@aws-sdk/lib-dynamodb";
import { S3Client, DeleteObjectCommand } from "@aws-sdk/client-s3";

const dynamoDb = DynamoDBDocumentClient.from(new DynamoDBClient({}));
const s3 = new S3Client({});

export const main = Util.handler(async (event) => {
  const userId =
    event.requestContext.authorizer?.iam.cognitoIdentity.identityId;
  const noteId = event?.pathParameters?.id;

  if (!userId) {
    throw new Error("Missing authenticated identity (userId)");
  }
  if (!noteId) {
    throw new Error("Missing path parameter: id");
  }

  // Get the note to find the attachment key
  const getParams = {
    TableName: Resource.Notes.name,
    Key: {
      userId,
      noteId,
    },
  };
  const result = await dynamoDb.send(new GetCommand(getParams));
  const note = result.Item;

  // If there is an attachment, delete it from S3
  if (note && note.attachment) {
    const bucketName = Resource.Uploads.name;
    const objectKey = note.attachment as string;
    console.log("Deleting S3 object", {
      bucketName,
      objectKey,
      userId,
      noteId,
    });
    try {
      await s3.send(
        new DeleteObjectCommand({
          Bucket: bucketName,
          Key: objectKey,
        })
      );
    } catch (err) {
      console.error("S3 DeleteObject failed", {
        bucketName,
        objectKey,
        error:
          err instanceof Error ? { message: err.message, name: err.name } : err,
      });
      throw err;
    }
  }

  // Delete the note from DynamoDB
  const deleteParams = {
    TableName: Resource.Notes.name,
    Key: {
      userId,
      noteId,
    },
  };
  await dynamoDb.send(new DeleteCommand(deleteParams));

  return JSON.stringify({ status: true });
});
